import React, { useState, useEffect } from 'react';
// import axios from 'axios';

const KYCManagement = () => {
  const [members, setMembers] = useState([
    { id: '1', fullName: 'Ahmed Ali', mobile: '+252611234567', status: 'Pending', date: '2023-10-25' },
    { id: '2', fullName: 'Fatima Noor', mobile: '+252617654321', status: 'Submitted', date: '2023-10-26' },
    { id: '3', fullName: 'Hassan Jama', mobile: '+252610000000', status: 'Approved', date: '2023-10-20' },
  ]);

  // useEffect(() => {
  //   axios.get('/api/members').then(res => setMembers(res.data));
  // }, []);

  const handleApprove = (id) => {
    // axios.put(`/api/members/${id}/kyc-status`, { status: 'Approved' }).then(() => {...})
    setMembers(members.map(m => m.id === id ? { ...m, status: 'Approved' } : m));
    alert('Member Approved');
  };

  const handleReject = (id) => {
    setMembers(members.map(m => m.id === id ? { ...m, status: 'Rejected' } : m));
    alert('Member Rejected');
  };

  return (
    <div>
      <div className="page-header">
        <h1>KYC & Member Management</h1>
        <p className="text-secondary">Review identity documents and approve members.</p>
      </div>

      <div className="glass-card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile Number</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map(member => (
                <tr key={member.id}>
                  <td style={{ fontWeight: 500 }}>{member.fullName}</td>
                  <td>{member.mobile}</td>
                  <td>{member.date}</td>
                  <td>
                    <span className={`badge badge-${member.status.toLowerCase()}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    {member.status !== 'Approved' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-success" onClick={() => handleApprove(member.id)}>Approve</button>
                        <button className="btn btn-danger" onClick={() => handleReject(member.id)}>Reject</button>
                      </div>
                    )}
                    {member.status === 'Approved' && (
                      <button className="btn" style={{ background: 'var(--surface-border)', color: 'white' }}>View Profile</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KYCManagement;
