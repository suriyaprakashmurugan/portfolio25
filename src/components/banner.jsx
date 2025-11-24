import React from "react";
import "../Banner.css";

const Banner = () => {
  const images = [
    {
      id: 1,
      src: "https://cdn3d.iconscout.com/3d/premium/thumb/html-3d-icon-png-download-9518251.png",
    },
    {
      id: 2,
      src: "https://static.vecteezy.com/system/resources/thumbnails/011/665/094/small/stylized-3d-css-icon-side-view-free-png.png",
    },
    {
      id: 3,
      src: "https://imgs.search.brave.com/d-mirKfKkR4f5XITYfOkMuJOEYPGSlLSjaMHPlYxtIE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzQzLzIvdGFpbHdp/bmQtY3NzLWxvZ28t/cG5nX3NlZWtsb2dv/LTQzNDA5MC5wbmc",
    },
    {
      id: 4,
      src: "https://i.pinimg.com/736x/f8/5b/8f/f85b8fbae36a23c52a33504d9f8fc5ab.jpg",
    },
    {
      id: 5,
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPfpThAkdosq4pDns4CsJEnq6ncQi1Isuq6Jc90xqwHxKIx6jObcd6CdeWLImkVpiav4Q&usqp=CAU",
    },
    {
      id: 6,
      src: "https://cdn.pixabay.com/photo/2016/11/19/22/25/html5-1841458_1280.png",
    },
    {
      id: 7,
      src: "https://imgs.search.brave.com/XRiP0Be9z-j-pgRWlzdi5NN4mYfuAa-LlJIyjp2H8BM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4ZWxiaW4uaW8v/djIvZHVtbXktY2xv/dWRuYW1lL0VFTTJP/My93cmtyL29yaWdp/bmFsLzYxMWE0MmNm/N2NmYTE2MjY5OTA1/Mjg2Yi82Mjk3MTIw/MzFmNWYwZjQ0ZDMw/ZDU0N2RfaWNvbnMt/MDMlMjAoMSkucG5n",
    },
    {
      id: 8,
      src: "https://cdn.pixabay.com/photo/2016/11/19/22/25/html5-1841458_1280.png",
    },
    {
      id: 9,
      src: "https://imgs.search.brave.com/XRiP0Be9z-j-pgRWlzdi5NN4mYfuAa-LlJIyjp2H8BM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4ZWxiaW4uaW8v/djIvZHVtbXktY2xv/dWRuYW1lL0VFTTJP/My93cmtyL29yaWdp/bmFsLzYxMWE0MmNm/N2NmYTE2MjY5OTA1/Mjg2Yi82Mjk3MTIw/MzFmNWYwZjQ0ZDMw/ZDU0N2RfaWNvbnMt/MDMlMjAoMSkucG5n",
    },
    {
      id: 10,
      src: "https://cdn.pixabay.com/photo/2016/11/19/22/25/html5-1841458_1280.png",
    },
  ];

  return (
    <div className="banner">
      <div className="slider" style={{ "--quantity": images.length }}>
        {images.map((image, index) => (
          <div
            key={image.id}
            className="item"
            style={{ "--position": index + 1 }}
          >
            <img src={image.src} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>
      {/* <div className="content">
        <h1 data-content="CSS ONLY">
          CSS ONLY
        </h1>
        <div className="author">
          <h2>LUN DEV</h2>
          <p><b>Web Design</b></p>
          <p>
            Subscribe to the channel to watch many interesting videos
          </p>
        </div>
        <div className="model"></div>
      </div> */}
    </div>
  );
};

export default Banner;
