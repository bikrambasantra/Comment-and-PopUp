import { use, useState } from "react";
import "./App.css";

function App() {
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);

  const [image, setImage] = useState(
    "https://www.thetimes.com/imageserver/image/%2Fmethode%2Ftimes%2Fprod%2Fweb%2Fbin%2F7510fc3d-ce85-4200-a7cf-49d6f22ea9e7.jpg?crop=4999%2C2812%2C0%2C0"
  );

  const handleSubmit = () => {
    if (comment.trim() !== "") {
      setShowComment(true);
    }
  };

  const handlecancel = () => {
    setShowComment(false);
    setComment("");
  };

  window.addEventListener("keydown", handlekey);

  function handlekey(event) {
    if (event.key === "Enter") {
      handleSubmit();
    }
  }

  function changepic() {
    setImage((prev) => (prev === str1 ? str2 : str1));
  }

  const str1 =
    "https://www.thetimes.com/imageserver/image/%2Fmethode%2Ftimes%2Fprod%2Fweb%2Fbin%2F7510fc3d-ce85-4200-a7cf-49d6f22ea9e7.jpg?crop=4999%2C2812%2C0%2C0";
  const str2 =
    "https://content.r9cdn.net/rimg/dimg/7d/10/d91b782d-city-53277-17313d53696.jpg?width=1366&height=768&xhint=2312&yhint=1762&crop=true";
  let s = str2;
  return (
    <div className="main-div">
      <img src={image} alt="" className="img" />
      <div className="comment-div">
        <h3>Write your comment below </h3>

        <input
          type="text"
          id="input"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleSubmit} className="btn">
          Submit
        </button>
      </div>
      <button className="scroll-btn" onClick={changepic}>
        <img
          src="https://static.thenounproject.com/png/2005348-200.png"
          alt=""
          className="scroll-img"
        />
      </button>
      {showComment && (
        <div className="popup">
          <p className="title-com">This is your comment</p>
          <p>
            {" ' "}
            {comment} {" '"}
          </p>
          <button className="btn" onClick={handlecancel}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
