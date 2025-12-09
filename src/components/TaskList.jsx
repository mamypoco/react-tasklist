import './TaskList.css'
import TaskItem from './TaskItem'


const TaskList = () => {
  return (
    <ul className="task-container">
      <TaskItem />
      <TaskItem />
      <TaskItem />
      <TaskItem />
      
    </ul>
    
  )
}

export default TaskList