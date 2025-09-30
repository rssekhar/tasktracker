import { useContext, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin2Fill } from "react-icons/ri";
import { StatusCountContext } from "../../App";
export default function TaskList({ taskList, handleEdit, handleDelete, deleteCount }) {
    const { count, setCount } = useContext(StatusCountContext)
    // console.log(count,setCount)


    useEffect(() => {
        const successCount = taskList.filter((eachVal) => eachVal.taskStatus === "Done")
        const pendingCount = taskList.filter((eachVal) => eachVal.taskStatus !== "Done")
        setCount({
            all_tasks: (taskList.length > 0) ? taskList.length : 0,
            completed_tasks: (successCount.length > 0) ? successCount.length : 0,
            pending_tasks: (pendingCount.length > 0) ? pendingCount.length : 0,
            deleted_tasks: (deleteCount.length > 0) ? deleteCount.length : 0,
        })
        // console.log((taskList.length > 0) ? taskList.length : 0)

    }, [taskList])

    return (
        <>
            <div className="container-fluid">

                <div>
                    <table className="table table-bordered table-hover">
                        <thead className="text-center">
                            <tr>
                                <th>Task Name</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-center">
                            {
                                taskList.length > 0 && (
                                    taskList.map((eachVal) => {
                                        const { id, taskName, taskStartDate, taskEndDate, taskStatus } = eachVal

                                        return (
                                            <tr key={id}>
                                                <td>{taskName}</td>
                                                <td>{taskStartDate}</td>
                                                <td>{taskEndDate}</td>
                                                <td>{taskStatus}</td>
                                                <td>
                                                    <div className="d-flex align-items-center text-center justify-content-center">


                                                        <button data-bs-toggle="offcanvas"
                                                            data-bs-target="#offcanvasRight"
                                                            aria-controls="offcanvasRight" className="btn border-none edit" onClick={() => handleEdit(id)}><FaEdit /></button>
                                                        &nbsp;
                                                        <button className="btn border-none delete" onClick={() => handleDelete(id)}><RiDeleteBin2Fill /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })
                                )
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}