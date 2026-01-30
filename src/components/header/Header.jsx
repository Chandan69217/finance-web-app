import style from './Header.module.css';
import { Link } from 'react-router-dom';

export default function Header(){
    return(
        <div className="container-fluid sb1">
            <div className={`row ${style.row}`}>

               
                <div className="col-md-9  col-sm-4 col-xs-8  ">
                  <div className='Container'>
                    <div className='row'>
                        <div className='col'>
                                <Link to="#" className="btn-close-menu"><i className="fa fa-times" aria-hidden="true"></i></Link>
                                <Link to="#" className="atab-menu"><i className="fa fa-bars tab-menu" aria-hidden="true"></i></Link>

    
                        </div>
                        <div className='col'>
                                <Link to="/dashboard" className="logo">
                                    <img src="/images/logo1.png" alt="Logo" />
                                </Link>
                        </div>
                    </div>

                  </div>
                </div>
              
               
                <div className="col-md-1 tab-hide">
                    <div className="top-not-cen ">
                        <Link className='waves-effect btn-noti' to='#'><i className="fa fa-envelope-o" aria-hidden="true"></i><span>5</span></Link>
                    </div>
                </div>
             
                <div className="col-md-2 col-sm-8  col-xs-4">
                 
                    <Link className='waves-effect dropdown-button top-user-pro' to='#' data-activates='top-menu'><img src="images/user/6.png" alt="" />My Account <i class="fa fa-angle-down" aria-hidden="true"></i>
                    </Link>

                   
                    <ul id='top-menu' className='dropdown-content top-menu-sty'>


                        <li><Link to="/dashboard/profile" className="waves-effect"><i className="fa fa-building-o" aria-hidden="true"></i>View Profile</Link>
                        </li>
                        <li><Link to="/dashboard/welcome-letter" className="waves-effect"><i className="fa fa-umbrella" aria-hidden="true"></i> Welcome Letter</Link>
                        </li>
                        <li><Link to="/dashboard/identity-card" className="waves-effect"><i className="fa fa-flag-checkered" aria-hidden="true"></i>Identity Card</Link>
                        </li>
                        <li><Link to="/dashboard/change-password" claclassNamess="waves-effect"><i className="fa fa-tags" aria-hidden="true"></i>Change Password</Link>
                        </li>
                        <li className="divider"></li>
                        <li><Link href="#" className="ho-dr-con-last waves-effect"><i className="fa fa-sign-in" aria-hidden="true"></i> Logout</Link>
                        </li>
                    </ul>

                </div>
            </div>
        </div>
    )
}