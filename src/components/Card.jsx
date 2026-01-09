import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark size={12}/> </button>
        </div>
        <div className="center">
          <h3>{props.comp} <span>{props.date}</span></h3>
          <h2>{props.Post}</h2>
          <div className='tag'>
            <h3>{props.tago1}</h3>
            <h3>{props.tago2}</h3>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.paym}</h3>
            <p>{props.loc}</p>
          </div>
          <button>Apply Now</button>

        </div>
        
      </div>
  )
}

export default Card

