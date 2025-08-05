import React from 'react';
import './WeatherBackground.css';

const backgrounds = {
  ClearDay: 'https://media.istockphoto.com/id/962500712/video/4k-tl-cloudy-sky-with-sun-rays.mp4?s=mp4-640x640-is&k=20&c=nPPwovJCYRu0T7Hbz2K38ut6QOLZjIEcQJS2ZqqQoVA=',
  ClearNight: 'https://i.pinimg.com/originals/cc/0a/2f/cc0a2f829852034dde9fcacaf9cdcf6c.gif',
  CloudsDay: 'https://media.istockphoto.com/id/1033223252/video/cumulonimbus-cloud-moving-timelapse.jpg?s=640x640&k=20&c=8Fn_9hexXpFgT6mRBZ-bQH9JafyoO-q2jan8DVjDeO8=',
  CloudsNight: 'https://th.bing.com/th/id/R.2e95c6f318bcb0ae2e1dd6937ec99141?rik=lXbPXLsETDFmYQ&riu=http%3a%2f%2fwallup.net%2fwp-content%2fuploads%2f2017%2f03%2f16%2f218364-moon-clouds-sky-moonlight.jpg&ehk=SFbGKETtoHWxq0Kc4pEgRC9689EVUPhY9XUd5qk%2ff3M%3d&risl=&pid=ImgRaw&r=0',
  Rain: 'https://as1.ftcdn.net/v2/jpg/07/47/04/10/1000_F_747041051_G9t9KmktmGfDMJhjUM1aIRhXVMeHrKUJ.jpg',
  Snow: 'https://videocdn.cdnpk.net/videos/34ffb5a2-c97f-482d-912b-280e742851e6/horizontal/previews/clear/large.mp4?token=exp=1754296717~hmac=05bb114be41ab77be1aa9c926fa5b8517619fc3e611202afe6467f19f7ae4b3a',
  Thunderstorm: 'https://i.pinimg.com/736x/16/7a/fe/167afe82b566fee185e693313a78769c--both-sides-thunder.jpg',
  Haze: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCiZCDyysCB2_ixVK4c83ahrBf-gwuDyDzK2P6QiiDwKsIM0U9x_C6Vyy91Uzr0_o4GA&usqp=CAU',
  Drizzle:'https://ichef.bbci.co.uk/news/640/cpsprodpb/C199/production/_101016594_9aff074f-3d3b-4652-952b-d0bea7b3949c.jpg',
};

const WeatherBackground = ({ weatherType }) => {
  const backgroundUrl = backgrounds[weatherType] || backgrounds['ClearDay'];
  const isVideo = backgroundUrl.endsWith('.mp4');

  if (isVideo) {
    return (
      <video
        className="weather-background"
        autoPlay
        loop
        muted
        playsInline
        src={backgroundUrl}
      >
        Your browser does not support the video tag.
      </video>
    );
  }

  return (
    <div
      className="weather-background"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
      }}
    />
  );
};

export default WeatherBackground;
