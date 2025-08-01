import { useState } from "react";
import Search from "./components/search";
const App = () => {
  const [searchTerm, setSearchTerm] = useState("i am batman");
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero-img.png" alt="hero" />
          <h1>
            find <span className="text-gradient">Movies</span>
          </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <h1 className="text-2xl text-white">{searchTerm}</h1>
      </div>
    </main>
  );
};
export default App;
