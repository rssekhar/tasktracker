import { useReducer, useRef, useState } from "react";
import { FaTasks } from "react-icons/fa";
import { v4 as uuidv4 } from "uuid";

import "react-datepicker/dist/react-datepicker.css";
import TaskList from "../Pages/TaskList";

const initalState = (state, action) => {
    switch (action.type) {
        case "add":
            return [...state, action.payload]
        case "delete":
            return state.filter((eachVal) => eachVal.id !== action.payload)
        case "update":
            return state.map((eachVal) => eachVal.id === action.payload.id ? { ...eachVal, ...action.payload } : eachVal)
        case "default":
            return state
    }
}

export default function AddTask() {

    const [state, dispath] = useReducer(initalState, [])
    const taskName = useRef();
    const taskStatus = useRef();
    const [editId, setEditId] = useState("")

    const [deleteCount, setDeleteCount] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault();
        // below object is useful for creating new recored of each time
        // editId is useful for edit functionality
        const existingTask = state.find((eachVal)=>eachVal.id === editId)
        const newTask = {
            id: editId ? editId : uuidv4(),
            taskName: taskName.current.value.toLowerCase(),
            // below key values we are updating dynamically
            taskStartDate: editId ? existingTask?.taskStartDate : new Date().toLocaleString(),
            taskEndDate: editId && taskStatus.current.value === "Done" ? new Date().toLocaleString() : "",
            taskStatus: editId ? taskStatus.current.value : '',

        }

        if (editId) {
            // console.log('edit', newTask)
            dispath({ type: "update", payload: newTask })
            setEditId("")
        }
        else {
            // console.log('add', newTask)
            dispath({ type: "add", payload: newTask })
            setEditId("")

        }
        // after submit the form it clears the old entered value
        taskName.current.value = ""
    };


    const handleEdit = (id) => {
        // console.log('edit', id);
        // here we are finding the id in state obj and set the id in edit state

        const newEdit = state.find((eachVal) => {

            return eachVal.id === id && eachVal
        })
        // console.log(newEdit)
        setEditId(newEdit.id)

        // as per find we have get 1 id related object and set key related value to form input
        taskName.current.value = newEdit.taskName


    }
    const handleDelete = (id) => {
        // console.log('delete', id);
        const confirmBtn = window.confirm("Are you sure do you want to delete this task ?");
        if (confirmBtn) {
            setDeleteCount([...deleteCount, [id]])
            dispath({ type: 'delete', payload: id })
        }
    }

    return (
        <div className="container-fluid">
            <div className="add_task">
                <div className="card">
                    <div className="card-header d-flex justify-content-between align-items-center p-2">
                        <div>
                            <h5 className="m-0">Task Summary</h5>
                        </div>
                        <div>
                            <button
                                className="btn btn-primary"
                                type="button"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasRight"
                                aria-controls="offcanvasRight"
                            >
                                Add Task
                            </button>

                            <div
                                className="offcanvas offcanvas-end"
                                tabIndex="-1"
                                id="offcanvasRight"
                                aria-labelledby="offcanvasRightLabel"
                            >
                                <div className="offcanvas-header">
                                    <h5 className="offcanvas-title" id="offcanvasRightLabel">
                                        {editId ? "Edit Task" : "Add Task"}
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="offcanvas"
                                        aria-label="Close"
                                    ></button>
                                </div>
                                <div className="offcanvas-body">
                                    <form method="post" onSubmit={handleSubmit}>
                                        <div>
                                            <label htmlFor="taskName" className="form-label">
                                                Task Name
                                            </label>
                                            <div className="input-group mb-3">
                                                <span className="input-group-text" id="basic-addon1">
                                                    <FaTasks />
                                                </span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="taskName"
                                                    ref={taskName} placeholder="Task Name..."
                                                    required
                                                />
                                            </div>
                                            {
                                                editId && (
                                                    <div>
                                                        <label htmlFor="taskName" className="form-label">
                                                            Status
                                                        </label>
                                                        <select name="tastStatus" id="taskStatus" className="form-control" ref={taskStatus}>
                                                            <option value="">Select</option>
                                                            <option value="Done">Done</option>
                                                            <option value="Work In Progress">Work In Progress</option>
                                                            <option value="Not Yet Started">Not Yet Started</option>
                                                        </select>

                                                    </div>
                                                )
                                            }
                                        </div>


                                        <div>
                                            <button type="submit" className="btn btn-primary">
                                                {editId ? "Update" : "Submit"}
                                            </button>
                                            &nbsp;
                                            {
                                                editId && (
                                                    <button type="submit" className="btn btn-primary" onClick={() => dispath({ type: "default", payload: state })}>
                                                        Cancel
                                                    </button>
                                                )
                                            }
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <TaskList taskList={state} handleEdit={handleEdit} handleDelete={handleDelete} deleteCount={deleteCount} />
                </div>
            </div>
        </div>
    );
}
