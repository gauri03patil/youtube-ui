import React from 'react'
import './sideNavbar.css'
import HomeIcon from '@mui/icons-material/Home';
import VideocamIcon from '@mui/icons-material/Videocam';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import RecentActorsIcon from '@mui/icons-material/RecentActors';
import HistoryIcon from '@mui/icons-material/History';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import SmartDisplayOutlinedIcon from '@mui/icons-material/SmartDisplayOutlined';
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ContentCutIcon from '@mui/icons-material/ContentCut';
const SideNavbar = ({sideNavbar}) => {
    return (
        <div className={sideNavbar?"home-sideNavbar":"homeSideNavbarHide"}>
            <div className="home_sideNavbarTop">
                <div className={`home_sideNavbarTopOption`} >
                    <HomeIcon />
                    <div className="home_sideNavbarTopOptionTitle" >Home</div>
                </div>

                <div className={`home_sideNavbarTopOption`} >
                    <VideocamIcon />
                    <div className="home_sideNavbarTopOptionTitle" >Shorts</div>
                </div>

                <div className={`home_sideNavbarTopOption`} >
                    <SubscriptionsIcon />
                    <div className="home_sideNavbarTopOptionTitle" >Subscription</div>
                </div>
            </div>

            <div className="home_sideNavbarMiddle">
                <div className={`home_sideNavbarTopOption`} >
                    <div className="home_sideNavbarTopOptionTitle" >You</div>
                    <ChevronRightIcon />

                </div>
                <div className={`home_sideNavbarTopOption`} >
                    <RecentActorsIcon />
                    <div className="home_sideNavbarTopOptionTitle" >Your Channel</div>
                </div>

                <div className={`home_sideNavbarTopOption`} >
                    <HistoryIcon />
                    <div className="home_sideNavbarTopOptionTitle" >History</div>
                </div>

                <div className={`home_sideNavbarTopOption`} >
                    <PlaylistAddIcon />
                    <div className="home_sideNavbarTopOptionTitle" >Playlist</div>
                </div>

                <div className={`home_sideNavbarTopOption `} >
                    <SmartDisplayOutlinedIcon />
                    <div className="home_sideNavbarTopOptionTitle">Your videos</div>
                </div>
                <div className={`home_sideNavbarTopOption `}>
                    <WatchLaterOutlinedIcon />
                    <div className="home_sideNavbarTopOptionTitle">Watch later</div>
                </div>

                <div className={`home_sideNavbarTopOption `}>
                    <ThumbUpAltOutlinedIcon />
                    <div className="home_sideNavbarTopOptionTitle">Liked videos</div>
                </div>
                <div className={`home_sideNavbarTopOption }`}>
                    <ContentCutIcon />
                    <div className="home_sideNavbarTopOptionTitle">Your clips</div>
                </div>

            </div>

            <div className="home_sideNavbarMiddle">
                <div className="home_sideNavbarTopOption">
                    <div className="home_sideNavbarTopOptionTitleHeader">Subscription</div>

                </div>

                <div className="home_sideNavbarTopOption">
                    <img className='home_sideNavbar_ImgLogo' src='https://wallpapercave.com/wp/wp8223158.jpg' />
                    <div className="home_sideNavbarTopOptionTitle">Nat Geo Travel</div>
                </div>


                <div className="home_sideNavbarTopOption">
                    <img className='home_sideNavbar_ImgLogo' src='https://static.seekingalpha.com/cdn/s3/uploads/getty_images/1398845506/image_1398845506.jpg?io=getty-c-w1280' />
                    <div className="home_sideNavbarTopOptionTitle">Ford Motor Company</div>
                </div>

                <div className="home_sideNavbarTopOption">
                    <img className='home_sideNavbar_ImgLogo' src='https://www.designyourway.net/blog/wp-content/uploads/2019/09/jeeps-600x412.jpg' />
                    <div className="home_sideNavbarTopOptionTitle">Jeep India</div>
                </div>

            </div>
        </div>
    )
}

export default SideNavbar