import React from "react";
import { CiSearch } from "react-icons/ci";
import { FaHome } from "react-icons/fa";
import { MdExplore } from "react-icons/md";
const Tiktok = () => {
  return (
    <main>
      <div className="body">
        <div className="bodyholder">
          <section className="first">
            <p>Tiktok</p>
            <article>
              <CiSearch /> <input type="text" placeholder="search" />
            </article>
            <section className="section">
              <FaHome /> <p>For You</p>
            </section>
            <section className="section">
              <MdExplore /> <p>Explore</p>
            </section>
            <section className="section">
              <MdExplore /> <p>Following</p>
            </section>
            <section className="section">
              <MdExplore /> <p>Upload</p>
            </section>
            <section className="section">
              <MdExplore /> <p>Live</p>
            </section>
            <section className="section">
              <MdExplore /> <p>More</p>
            </section>
            <button>Log in</button>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Tiktok;
