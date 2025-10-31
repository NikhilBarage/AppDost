import React from "react";

function NewsItem({ title, desc, imageURL, newsUrl, sourceName }) {
  return (
    <div className="card my-3 shadow-sm">
      <img src={imageURL} className="card-img-top" alt="news" />
      <div className="card-body">
        <h5 className="card-title">{title ? title.slice(0, 70) : "No title available"}</h5>
        <p className="text-end text-secondary fs-6">– {sourceName}</p>
        <p className="card-text">{desc ? desc.slice(0, 120) + "..." : "No description available."}</p>
        <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
          Read More →
        </a>
      </div>
    </div>
  );
}

export default NewsItem;
