import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  .hard-skills{
    margin-top: 1.6rem;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1.8rem;
  }
  .hability{
    display: flex;
    flex-direction: column;
    align-items: center;

    img{
      width: 3.4rem;
    }
  }

  h2{
    display: inline-block;
    margin-bottom: 3rem;
    font-size: 4rem;
    margin-top: 0rem;
    color: var(--green);
    font-weight: 700;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 60px;
      height: 4px;
      background: linear-gradient(90deg, var(--green), transparent);
      border-radius: 2px;
    }
  }

  h3{
    margin-top: 2.5rem;
    margin-bottom: 1rem;
    color: var(--green);
    font-size: 2.2rem;
    font-weight: 600;
  }

  h4{
    color: var(--text-color);
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  p{
    font-size: 1.6rem;
    line-height: 1.8;
    letter-spacing: 0.05rem;
    font-weight: 400;
    color: var(--text-light);
    margin-bottom: 1.5rem;
    text-align: justify;

    &:first-of-type {
      font-size: 1.8rem;
      font-weight: 500;
      color: var(--text-color);
    }

    &:last-of-type {
      margin-bottom: 0;
    }
  }

  .education, .experience {
    background: rgba(35, 206, 107, 0.05);
    padding: 2rem;
    border-radius: 1rem;
    border-left: 4px solid var(--green);
    margin: 2rem 0;

    h3 {
      margin-top: 0;
      margin-bottom: 1.5rem;
    }

    h4 {
      color: var(--green);
      margin-bottom: 0.8rem;
    }

    p {
      margin-bottom: 0.8rem;
      font-size: 1.5rem;

      &:last-child {
        margin-bottom: 0;
        font-weight: 600;
        color: var(--text-color);
      }
    }
  }
  
  

  .about-image{
    text-align: center;
    img{
      margin-top: 2rem;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--green);
      filter: grayscale(0);
      transition: all 0.5s;
      &:hover{
        transform: scale(1.05);
        border-color: var(--green);
      }
    }
  }

  @media only screen and (max-width: 480px) {
    .about-image {
      max-width: 100%;
      margin-top: 4rem;
      img{
        width: 300px;
        height: 300px;
      }
    }
  }

  @media (max-width: 960px){
    display: block;
    text-align: center;

    h2 {
      font-size: 3.2rem;
      text-align: center;

      &::after {
        left: 50%;
        transform: translateX(-50%);
      }
    }

    h3 {
      font-size: 2rem;
    }

    p {
      text-align: center;
      font-size: 1.5rem;

      &:first-of-type {
        font-size: 1.7rem;
      }
    }

    .education, .experience {
      text-align: left;
      margin: 1.5rem 0;
      padding: 1.5rem;

      p {
        text-align: left;
      }
    }

    .hard-skills{
      justify-content: center;
    }
    .about-image{
      display: flex;
      justify-content: center;
      max-width: 100%;
      img{
        width: 350px;
        height: 350px;
      }
    }
  }

  @media (max-width: 740px) {
    h2 {
      font-size: 2.8rem;
    }

    h3 {
      font-size: 1.8rem;
    }

    p {
      font-size: 1.4rem;

      &:first-of-type {
        font-size: 1.6rem;
      }
    }

    .education, .experience {
      padding: 1.2rem;

      h4 {
        font-size: 1.6rem;
      }

      p {
        font-size: 1.3rem;
      }
    }
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 2.4rem;
    }

    .education, .experience {
      padding: 1rem;
      margin: 1rem 0;
    }
  }

`