
import { Link } from "react-router-dom";

export default function AdminDashboard() {
    return (
        <div className="sb2-2">

            <div className="sb2-2-2">
                <ul>
                    <li><Link to="index-2.html"><i className="fa fa-home" aria-hidden="true"></i> Home</Link>
                    </li>
                    <li className="active-bre"><Link to="#"> Dashboard</Link>
                    </li>
                    {/* <li className="page-back"><Link to="index-2.html"><i className="fa fa-backward" aria-hidden="true"></i> Back</Link>
                    </li> */}
                </ul>
            </div>


            <div className="ad-v2-hom-info">
                <div className="ad-v2-hom-info-inn">
                    <ul>
                        <li>
                            <div className="ad-hom-box ad-hom-box-1">
                                <span className="ad-hom-col-com ad-hom-col-1"><i class="fa fa-users"></i></span>
                                <div className="ad-hom-view-com">
                                    <p><i className="fa  fa-arrow-up up"></i> Active Users</p>
                                    <h3>22,520</h3>
                                </div>
                            </div>
                        </li>

                        <li>
                            <div className="ad-hom-box ad-hom-box-3">
                                <span className="ad-hom-col-com ad-hom-col-2"><i class="fa fa-user-times" aria-hidden="true"></i></span>
                                <div className="ad-hom-view-com">
                                    <p><i className="fa  fa-arrow-up up"></i> Inactive Users</p>
                                    <h3>22,520</h3>
                                </div>
                            </div>
                        </li>

                        <li>
                            <div className="ad-hom-box ad-hom-box-2">
                                <span className="ad-hom-col-com ad-hom-col-3"><i class="fa fa-inr" aria-hidden="true"></i></span>
                                <div className="ad-hom-view-com">
                                    <p><i className="fa  fa-arrow-up up"></i> Total Income</p>
                                    <h3>22,520</h3>
                                </div>
                            </div>
                        </li>

                        <li>
                            <div className="ad-hom-box ad-hom-box-4">
                                <span className="ad-hom-col-com ad-hom-col-4"><i class="fa fa-inr" aria-hidden="true"></i></span>
                                <div className="ad-hom-view-com">
                                    <p><i className="fa  fa-arrow-up up"></i> withdrawal</p>
                                    <h3>22,520</h3>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>



            <div className="sb2-2-3">
                <div className="row">

                    <div className="col-md-6">
                        <div className="box-inn-sp">
                            <div className="inn-title">
                                <h4>Country Campaigns</h4>
                                <p>Airtport Hotels The Right Way To Start A Short Break Holiday</p>
                                <Link className='dropdown-button drop-down-meta' to='#' data-activates='dropdown1'><i className="material-icons">more_vert</i></Link>

                                <ul id='dropdown1' className='dropdown-content'>
                                    <li><Link to="#!">Add New</Link>
                                    </li>
                                    <li><Link to="#!">Edit</Link>
                                    </li>
                                    <li><Link to="#!">Update</Link>
                                    </li>
                                    <li className="divider"></li>
                                    <li><Link to="#!"><i className="material-icons">delete</i>Delete</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">subject</i>View All</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">play_for_work</i>Download</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-inn">
                                <div className="table-responsive table-desi">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Country</th>
                                                <th>Client</th>
                                                <th>Changes</th>
                                                <th>Budget</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Australia</span>
                                                </td>
                                                <td>Beavis</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>2.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$1478</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">Active</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Cuba</span>
                                                </td>
                                                <td>Felix</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>1.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$951</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">Closed</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">France</span>
                                                </td>
                                                <td>Cannibus</td>
                                                <td><span className="txt-danger"><i className="fa fa-angle-up" aria-hidden="true"></i><span>-8.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$632</span>
                                                </td>
                                                <td>
                                                    <span className="label label-default">Hold</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Norway</span>
                                                </td>
                                                <td>Neosoft</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>7.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$325</span>
                                                </td>
                                                <td>
                                                    <span className="label label-default">Hold</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">South Africa</span>
                                                </td>
                                                <td>Hencework</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>9.43%</span></span>
                                                </td>
                                                <td>
                                                    <span>$258</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">Active</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-6">
                        <div className="box-inn-sp">
                            <div className="inn-title">
                                <h4>Country Campaigns</h4>
                                <p>Airtport Hotels The Right Way To Start A Short Break Holiday</p>
                                <Link className='dropdown-button drop-down-meta' to='#' data-activates='dropdown2'><i className="material-icons">more_vert</i></Link>

                                <ul id='dropdown2' className='dropdown-content'>
                                    <li><Link to="#!">Add New</Link>
                                    </li>
                                    <li><Link to="#!">Edit</Link>
                                    </li>
                                    <li><Link to="#!">Update</Link>
                                    </li>
                                    <li className="divider"></li>
                                    <li><Link to="#!"><i className="material-icons">delete</i>Delete</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">subject</i>View All</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">play_for_work</i>Download</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-inn">
                                <div className="table-responsive table-desi">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>State</th>
                                                <th>Client</th>
                                                <th>Changes</th>
                                                <th>Budget</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><span className="txt-dark weight-500">California</span>
                                                </td>
                                                <td>Beavis</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>2.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$1478</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">Active</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Florida</span>
                                                </td>
                                                <td>Felix</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>1.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$951</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">Closed</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Hawaii</span>
                                                </td>
                                                <td>Cannibus</td>
                                                <td><span className="txt-danger"><i className="fa fa-angle-up" aria-hidden="true"></i><span>-8.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$632</span>
                                                </td>
                                                <td>
                                                    <span className="label label-default">Hold</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">Alaska</span>
                                                </td>
                                                <td>Neosoft</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>7.43%</span></span>
                                                </td>
                                                <td>
                                                    <span className="txt-dark weight-500">$325</span>
                                                </td>
                                                <td>
                                                    <span className="label label-default">Hold</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="txt-dark weight-500">New Jersey</span>
                                                </td>
                                                <td>Hencework</td>
                                                <td><span className="txt-success"><i className="fa fa-angle-up" aria-hidden="true"></i><span>9.43%</span></span>
                                                </td>
                                                <td>
                                                    <span>$258</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">Active</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="sb2-2-3">
                <div className="row">
                    <div className="col-md-12">
                        <div className="box-inn-sp">
                            <div className="inn-title">
                                <h4>User Details</h4>
                                <p>Airtport Hotels The Right Way To Start A Short Break Holiday</p>
                                <Link className="dropdown-button drop-down-meta" to="#" data-activates="dr-users"><i className="material-icons">more_vert</i></Link>
                                <ul id="dr-users" className="dropdown-content">
                                    <li><Link to="#!">Add New</Link>
                                    </li>
                                    <li><Link to="#!">Edit</Link>
                                    </li>
                                    <li><Link to="#!">Update</Link>
                                    </li>
                                    <li className="divider"></li>
                                    <li><Link to="#!"><i className="material-icons">delete</i>Delete</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">subject</i>View All</Link>
                                    </li>
                                    <li><Link to="#!"><i className="material-icons">play_for_work</i>Download</Link>
                                    </li>
                                </ul>


                            </div>
                            <div className="tab-inn">
                                <div className="table-responsive table-desi">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>User</th>
                                                <th>Name</th>
                                                <th>Phone</th>
                                                <th>Email</th>
                                                <th>Country</th>
                                                <th>Listings</th>
                                                <th>Enquiry</th>
                                                <th>Bookings</th>
                                                <th>Reviews</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><span className="list-img"><img src="images/user/1.png" alt="" /></span>
                                                </td>
                                                <td><Link to="#"><span className="list-enq-name">Marsha Hogan</span><span className="list-enq-city">Illunois, United States</span></Link>
                                                </td>
                                                <td>+01 3214 6522</td>
                                                <td>chadengle@dummy.com</td>
                                                <td>Australia</td>
                                                <td>
                                                    <span className="label label-primary">02</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">12</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">24</span>
                                                </td>
                                                <td>
                                                    <span className="label label-info">36</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="list-img"><img src="images/user/2.png" alt="" /></span>
                                                </td>
                                                <td><Link to="#"><span className="list-enq-name">Marsha Hogan</span><span className="list-enq-city">Illunois, United States</span></Link>
                                                </td>
                                                <td>+01 3214 6522</td>
                                                <td>chadengle@dummy.com</td>
                                                <td>Australia</td>
                                                <td>
                                                    <span className="label label-primary">02</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">12</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">24</span>
                                                </td>
                                                <td>
                                                    <span className="label label-info">36</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="list-img"><img src="images/user/3.png" alt="" /></span>
                                                </td>
                                                <td><Link to="#"><span className="list-enq-name">Marsha Hogan</span><span className="list-enq-city">Illunois, United States</span></Link>
                                                </td>
                                                <td>+01 3214 6522</td>
                                                <td>chadengle@dummy.com</td>
                                                <td>Australia</td>
                                                <td>
                                                    <span className="label label-primary">02</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">12</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">24</span>
                                                </td>
                                                <td>
                                                    <span className="label label-info">36</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="list-img"><img src="images/user/4.png" alt="" /></span>
                                                </td>
                                                <td><Link to="#"><span className="list-enq-name">Marsha Hogan</span><span className="list-enq-city">Illunois, United States</span></Link>
                                                </td>
                                                <td>+01 3214 6522</td>
                                                <td>chadengle@dummy.com</td>
                                                <td>Australia</td>
                                                <td>
                                                    <span className="label label-primary">02</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">12</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">24</span>
                                                </td>
                                                <td>
                                                    <span className="label label-info">36</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><span className="list-img"><img src="images/user/5.png" alt="" /></span>
                                                </td>
                                                <td><Link to="#"><span className="list-enq-name">Marsha Hogan</span><span className="list-enq-city">Illunois, United States</span></Link>
                                                </td>
                                                <td>+01 3214 6522</td>
                                                <td>chadengle@dummy.com</td>
                                                <td>Australia</td>
                                                <td>
                                                    <span className="label label-primary">02</span>
                                                </td>
                                                <td>
                                                    <span className="label label-danger">12</span>
                                                </td>
                                                <td>
                                                    <span className="label label-success">24</span>
                                                </td>
                                                <td>
                                                    <span className="label label-info">36</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* <section>
                <div className="fixed-action-btn vertical">
                    <Link className="btn-floating btn-large red pulse">
                        <i className="large material-icons">mode_edit</i>
                    </Link>
                    <ul>
                        <li><Link className="btn-floating red"><i className="material-icons">insert_chart</i></Link>
                        </li>
                        <li><Link className="btn-floating yellow darken-1"><i className="material-icons">format_quote</i></Link>
                        </li>
                        <li><Link className="btn-floating green"><i className="material-icons">publish</i></Link>
                        </li>
                        <li><Link className="btn-floating blue"><i className="material-icons">attach_file</i></Link>
                        </li>
                    </ul>
                </div>
            </section> */}

        </div>
    )
}

