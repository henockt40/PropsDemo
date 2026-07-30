import React, { Component } from "react";
import "./Row.css"; //! defualt, Modular, Sytled components
import phaseOneLogo from "../../assets/phase1.png";

export default class Row extends Component {
  render() {
    return (
      <div className="container">
        {/* image */}
        <div className="imageContainer">
          <img
            src={phaseOneLogo}
            alt="Phase1 Logo"
          />
        </div>

        {/* right side wrapper */}
        <div className="contentContainer">
          {/* title */}
          <div className="title">
            <h2>
              Phase 1: Building static websites
              using HTML, CSS & Bootstrap
            </h2>
          </div>
          {/* description */}
          <div className="description">
            <h3>
              In this phase, you'll learn about
              the underlying structure of the web
              - HTML. You'll also learn how to
              apply styling to a website through
              CSS. To help you build websites
              faster and easier, you will learn
              the Bootstrap framework. Along the
              way, you'll also learn about VS Code
              editor and Chrome's Developer Tools.
            </h3>
          </div>
          {/* Icon */}
          <div className="icon">{">"}</div>
        </div>
      </div>
    );
  }
}
