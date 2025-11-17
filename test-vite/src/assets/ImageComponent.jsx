import { Component } from "react";

class ImageComponent extends Component {
  render() {
    const { src, alt } = this.props;
    return (
      <>
        <img src={src} alt={alt} className="rounded-5"/>
      </>
    );
  }
}

export default ImageComponent;
