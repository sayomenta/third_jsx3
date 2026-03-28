import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      liked: false,
      count: 0,
    };
  }

  toggleLike = () => {
    if (this.state.liked) {
      this.setState({
        count: this.state.count - 1,
        liked: !this.state.liked,
      });
    } else {
      this.setState({
        count: this.state.count + 1,
        liked: !this.state.liked,
      });
    }
  };

  render() {
    return (
      <>
        <div>
          <button onClick={this.toggleLike}>
            {this.state.liked ? "❤ Лайк" : "🤍 Лайк"}
          </button>
          <p>Количество лайков: {this.state.count}</p>
        </div>
      </>
    );
  }
}

export default App;

// import React, { use, useState } from "react";

// const App = () => {
//   const [liked, setLiked] = useState(false);
//   const [count, setCount] = useState(0);

//   const toggleLike = () => {
//     if (liked) {
//       setCount(count - 1);
//     } else {
//       setCount(count + 1);
//     }
//     setLiked(!liked);
//   };
//   return (
//     <>
//       <div>
//         <button onClick={toggleLike}>{liked ? "❤ Лайк" : "🤍 Лайк"}</button>
//         <p>Количество лайков: {count}</p>
//       </div>
//     </>
//   );
// };

// export default App;

// import React, { useState } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(count + 1);
//   };

//   const decrement = () => {
//     setCount(count - 1);
//   };

//   const multiply = () => {
//     setCount(count * 2);
//   };

//   const division = () => {
//     setCount(count / 2);
//   };

//   const reset = () => {
//     setCount(0);
//   };

//   return (
//     <>
//       <div>
//         <h1>Счётчик: {count}</h1>
//         <button onClick={increment}>+</button>
//         <button onClick={decrement}>-</button>
//         <button onClick={multiply}>*</button>
//         <button onClick={division}>/</button>
//         <button onClick={reset}>Сброс</button>
//       </div>
//     </>
//   );
// };

// export default App;
