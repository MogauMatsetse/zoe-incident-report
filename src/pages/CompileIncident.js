import React from 'react';
import './CompileIncident.css';

const CompileIncident = () => {
  return (
    <div className="page-content">
      <div className = "Mainbtn">
        <tr>
        <td> <button className='btnCompile'>Compile Incident Report</button> </td> 
        <td><button className='btnView'>View Incident Report</button></td>
        </tr>
      </div>

    
      <form className="incident-form">
        <div>
          <label>Employee Last Name</label>
          <input type="text" placeholder="Last Name" />
        </div>
        <div>
          <label>Employee First Names</label>
          <input type="text" placeholder="First Name" />
        </div>
        <div>
          <label>Date of Incident</label>
          <input type="date" />
        </div>
        <div>
          <label>Time of Incident</label>
          <input type="time" />
        </div>
        <div>
          <label>Reason for Incident</label>
          <textarea placeholder="Reason for incident"></textarea>
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default CompileIncident;
