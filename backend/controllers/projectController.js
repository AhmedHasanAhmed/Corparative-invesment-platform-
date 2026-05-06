const Project = require('../models/Project');
const ProjectInvestment = require('../models/ProjectInvestment');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Admin
exports.createProject = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized as admin' });
    }

    const project = new Project(req.body);
    await project.save();

    // Create a Project Wallet
    const wallet = new Wallet({
      projectId: project._id,
      walletType: 'Project Wallet',
      balance: 0
    });
    await wallet.save();

    res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while creating project' });
  }
};

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching projects' });
  }
};

// @desc    Invest in a project
// @route   POST /api/projects/:id/invest
// @access  Private/Member
exports.investInProject = async (req, res) => {
  try {
    const { amount } = req.body;
    const projectId = req.params.id;
    const memberId = req.user.id;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid investment amount' });
    }

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    if (project.status !== 'Open' && project.status !== 'Active') {
      return res.status(400).json({ message: 'Project is not open for investment' });
    }

    // Check member wallet balance
    const memberWallet = await Wallet.findOne({ memberId, walletType: 'Member Wallet' });
    if (!memberWallet || memberWallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient wallet balance' });
    }

    // Check project wallet
    const projectWallet = await Wallet.findOne({ projectId, walletType: 'Project Wallet' });
    if (!projectWallet) return res.status(500).json({ message: 'Project wallet not found' });

    // Deduct from Member Wallet
    memberWallet.balance -= amount;
    await memberWallet.save();

    // Add to Project Wallet
    projectWallet.balance += amount;
    await projectWallet.save();

    // Update project total invested
    project.totalInvested += amount;
    await project.save();

    // Create Investment Record
    const investment = new ProjectInvestment({
      projectId,
      memberId,
      amount
    });
    await investment.save();

    // Create Ledger Transaction
    const transaction = new Transaction({
      referenceType: 'Investment',
      referenceId: investment._id,
      debitAccount: memberWallet._id,
      creditAccount: projectWallet._id,
      amount,
      createdBy: memberId,
      description: `Investment in project: ${project.title}`
    });
    await transaction.save();

    res.status(200).json({ message: 'Investment successful', investment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error processing investment' });
  }
};
