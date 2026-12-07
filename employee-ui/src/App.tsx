import React from 'react';
import ListGroup from './components/ListGroup';
const App: React.FC = () => {
  return (
 <div className="container mt-4">
  <ListGroup />
 <h1 className="text-primary">Hospital Employee Management</h1>
 <button className="btn btn-primary">Bootstrap works</button>
 </div>
 );
};
export default App;