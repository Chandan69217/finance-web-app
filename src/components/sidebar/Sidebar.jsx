import { NavLink,Link } from "react-router-dom";

export default function Sidebar(){

    return(
        <div className="container-fluid sb2">
            <div className="row">
                <div className="sb2-1">

                    {/* profile details */}

                    <div className="sb2-12">
                        <ul>
                            <li><img src="images/placeholder.jpg" alt="" />
                            </li>
                            <li>
                                <h5>Chandan Sharma <span> Santa Ana, CA</span></h5>
                            </li>
                            <li></li>
                        </ul>
                    </div>

                    {/* Menu List*/}

                    <div className="sb2-13">
                        <ul className="collapsible" data-collapsible="accordion">

                            <li><NavLink to="/dashboard" className="menu-active"><i className="fa fa-bar-chart" aria-hidden="true"></i> Dashboard</NavLink>
                            </li>

                            <li><NavLink to="javascript:void(0)" className="collapsible-header"><i className="fa fa-list-ul" aria-hidden="true"></i>Profile</NavLink>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><NavLink to="/dashboard/profile">Manage Profile</NavLink>
                                        </li>
                                        <li><Link to="/dashboard/welcome-letter">Welcome Letter</Link>
                                        </li>
                                        <li><Link to="/dashboard/identity-card">Identity Card</Link>
                                        </li>

                                        <li><Link to="/dashboard/change-password">Change Password</Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            
                            <li><Link to="javascript:void(0)" className="collapsible-header"><i className="fa fa-user" aria-hidden="true"></i> Users</Link>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><Link to="all-user">All Users</Link>
                                        </li>
                                        <li><Link to="add-user">Add New user</Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li><Link to="javascript:void(0)" className="collapsible-header"><i className="fa fa-umbrella" aria-hidden="true"></i>Packages</Link>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><Link to="package-all.html">All Packages</Link>
                                        </li>
                                        <li><Link to="package-add.html">Add New Package</Link>
                                        </li>
            
                                    </ul>
                                </div>
                            </li>
                            <li><Link to="javascript:void(0)" className="collapsible-header"><i className="fa fa-h-square" aria-hidden="true"></i> Meetings</Link>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><Link to="hotel-all.html">All Meetings</Link>
                                        </li>
                                        <li><Link to="hotel-add.html">Add New Meetings</Link>
                                        </li>
                                        <li><Link to="hotel-room-type-all.html">Re-Schedule Meeting</Link>
                                        </li>
                                    
                                    </ul>
                                </div>
                            </li>
                            <li><Link to="javascript:void(0)" className="collapsible-header"><i className="fa fa-picture-o" aria-hidden="true"></i>Community</Link>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><Link to="sight-see-all.html">Direct Referrals</Link>
                                        </li>
                                        <li><Link to="sight-see-add.html">Total Team</Link>
                                        </li>
                                        <li><Link to="sight-see-add.html">Team Summery</Link>
                                        </li>
                                        <li><Link to="sight-see-add.html">Genealogy</Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li><Link to="javascript:void(0)" className="collapsible-header"><i className="fa fa-calendar-o" aria-hidden="true"></i> Events</Link>
                                <div className="collapsible-body left-sub-menu">
                                    <ul>
                                        <li><Link to="event-all.html">All Events</Link>
                                        </li>
                                        <li><Link to="event-add.html">Add New Event</Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            <li><Link to="login.html" target="_blank"><i className="fa fa-sign-in" aria-hidden="true"></i> Logout</Link>
                            </li>
                        </ul>
                    </div>

                </div>
               
            </div>
        </div>
    )

}
