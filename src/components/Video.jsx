import { FaHeart, FaCommentDots, FaShare } from "react-icons/fa";

const Video = () => {
  const posts = [
    {
      id: 1,
      src: "https://www.w3schools.com/html/mov_bbb.mp4",
      user: "user1",
      caption: "This is a cool video 😎",
    },
    {
      id: 2,
      src: "https://www.w3schools.com/html/movie.mp4",
      user: "user2",
      caption: "Another vibe 🔥",
    },
  ];

  return (
    <main className="container">
      {posts.map((post) => (
        <div className="videoCard" key={post.id}>
          <video src={post.src} autoPlay loop muted className="video" />

          {/* Right Side Icons */}
          <div className="sidebar">
            <div className="icon">
              <FaHeart />
              <p>120</p>
            </div>
            <div className="icon">
              <FaCommentDots />
              <p>45</p>
            </div>
            <div className="icon">
              <FaShare />
              <p>Share</p>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="footer">
            <h4>@{post.user}</h4>
            <p>{post.caption}</p>
          </div>
        </div>
      ))}
    </main>
  );
};

export default Video;
