import { FaTasks } from "react-icons/fa";
import { BiTask } from "react-icons/bi";
import { VscTasklist } from "react-icons/vsc";
import { BiTaskX } from "react-icons/bi";
import { useContext } from "react";
import { StatusCountContext } from "../../App";
export default function StatusCards() {
    const {count} = useContext(StatusCountContext)
    // console.log(count)
    return (
        <>
            <div className="container-fluid">
                <div className="d-flex justify-content-center gap-3 text-center status_cards">
                    <div className="card">
                        <div className="card-body">
                            <div>
                                <i><FaTasks /></i>
                            </div>
                            <div>
                                <h3>{count.all_tasks}</h3>
                                <p>All</p>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body">
                            <div>
                                <i><BiTask /></i>
                            </div>
                            <div>
                                <h3>{count.completed_tasks}</h3>
                                <p>Complete</p>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body">
                            <div>
                                <i><VscTasklist /></i>
                            </div>
                            <div>
                                <h3>{count.pending_tasks}</h3>
                                <p>Pending</p>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body">
                            <div>
                                <i><BiTaskX /></i>
                            </div>
                            <div>
                                <h3>{count.deleted_tasks}</h3>
                                <p>Delete</p>
                            </div>
                        </div>
                    </div>

                </div>


            </div>
        </>
    )
}