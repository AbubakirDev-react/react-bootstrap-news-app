import React from 'react'

const NewItem = ({title,description,src,url}) => {
  return (
    <div className="card bg-dark text-light d-inline-block mx-3 my-3 p-2" style={{maxWidth:'345px'}}>
    <img src={src} className="card-img-top" style={{height:"200px"}} alt="..." />
  <div className="card-body">
    <h5 className="card-title">{title.slice(0,50)}...</h5>
    <p className="card-text">{description?description.slice(0,100): "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error aut, ipsum molestias minima dolorum debitis corrupti unde accusamus explicabo quod mollitia!..."} </p>
    <a href={url} className="btn btn-orange">Read More</a>
  </div>
</div>
  )
}

export default NewItem
