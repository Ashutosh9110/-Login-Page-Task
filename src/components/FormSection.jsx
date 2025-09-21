// import "./For  m.css"
import Button from "react-bootstrap/Button"

import React from 'react'

const FormSection = () => {
  return (
    <section className="form">
      <form>
        <input type="text" placeholder="Your name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <Button variant="outline-success">Submit</Button>
      </form>
    </section>
  )
}

export default FormSection