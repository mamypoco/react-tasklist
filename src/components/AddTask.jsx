import './AddTask.css'

const AddTask = () => {
  return ( 
    <div className='add-task-container'>
      <h1>Add a Task</h1>
      <div className="title-container">
        <h2>Title</h2>
        <input type="text" name="add-task"></input>
      
      </div>
      <div className="title-container">
        <h2>isComplete</h2>
        <select id="myDropdown" name="selectedOption">
            <option value="option1">Yes</option>
            <option value="option2">No</option>
        </select>
      </div>
      <button>Add Task</button>
    </div>
  );
};

export default AddTask;