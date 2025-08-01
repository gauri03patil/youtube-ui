import React, { useEffect, useState } from 'react';
import './homePage.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const HomePage = ({ sideNavbar }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/api/allVideo')
      .then(res => {
        setData(res.data.videos);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  const options = [
    "All", "Lotus", "Travel", "Cricket", "Music", "Live", "Mixes", "Gaming",
    "Coke Studio India", "Comedy", "Space", "Science", "National Park",
    "Ford Motor Company", "Nasa", "Coffee", "Sedan", "Solo Travel"
  ];

  return (
    <div className={sideNavbar ? 'homePage' : 'fullHomePage'}>
      <div className="homePage_options">
        {options.map((item, index) => (
          <div key={index} className="homePage_option">{item}</div>
        ))}
      </div>

      <div className={sideNavbar ? "home_mainPage" : "home_mainPageWithoutLink"}>
        {data?.map((item, ind) => (
          <Link to={`/watch/${item._id}`} className="youtube_Video" key={ind}>
            <div className="youtube_thumbnailBox">
              <img src={item.thumbnail} alt='' className='youtube_thumbnailPic' />
              <div className="youtube_timingThumbnail"></div>
            </div>
            <div className="youtubeTitleBox">
              <div className="youtubeTitleBoxProfile">
                <img src={item?.user?.profilePic} alt="" className="youtube_thumbnail_Profile" />
              </div>
              <div className="youtubeTitleBox_Title">
                <div className="youtube_videoTitle">{item?.title}</div>
                <div className="youtube_channelName">{item?.user?.channelName}</div>
                <div className="youtubeVideo_views">{item?.like} likes</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
