import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:sekarveeramuthu07@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="sekarveeramuthu07@gmail.com">sekarveeramuthu07@gmail.com</a>
        </div>
        <div>
        <a href="tel:+61 466376746"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+61 466376746">(+61)466376746</a>
        </div>  
      </div>
      <Form></Form>
    </Container>
  )
}