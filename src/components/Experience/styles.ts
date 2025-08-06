import styled from "styled-components";

export const Container = styled.section`
  margin-top: 15rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-top: 15rem;

  h2 {
    text-align: center;
    font-size: 4rem;
    margin-bottom: 3rem;
    color: var(--green);
  }

  .experience-list {
    display: flex;
    flex-direction: column;
    gap: 4rem;
    max-width: 1000px;
    margin: 0 auto;
  }

  .experience-item {
    background: var(--dark-background);
    border: 1px solid var(--border-color);
    border-radius: 1rem;
    padding: 3rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 32px rgba(35, 206, 107, 0.1);
    }
  }

  .experience-header {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;

    h3 {
      font-size: 2.2rem;
      color: var(--green);
      margin: 0;
    }

    .company {
      font-size: 1.8rem;
      font-weight: 600;
      color: var(--text-color);
    }
  }

  .duration {
    font-size: 1.4rem;
    color: var(--text-light);
    margin-bottom: 1rem;
    font-style: italic;
  }

  .tools {
    font-size: 1.4rem;
    margin-bottom: 2rem;
    padding: 1rem;
    background: rgba(35, 206, 107, 0.1);
    border-radius: 0.5rem;
    border-left: 4px solid var(--green);

    strong {
      color: var(--green);
    }
  }

  .contributions {
    h4 {
      font-size: 1.6rem;
      color: var(--green);
      margin-bottom: 1rem;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        position: relative;
        padding-left: 2rem;
        margin-bottom: 1rem;
        line-height: 1.6;
        font-size: 1.4rem;

        &:before {
          content: "▶";
          position: absolute;
          left: 0;
          color: var(--green);
          font-size: 1rem;
          top: 0.2rem;
        }

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  @media (max-width: 960px) {
    margin-top: 8rem;
    padding-top: 8rem;

    h2 {
      font-size: 3rem;
    }

    .experience-item {
      padding: 2rem;
    }

    .experience-header {
      h3 {
        font-size: 1.8rem;
      }

      .company {
        font-size: 1.6rem;
      }
    }
  }

  @media (max-width: 740px) {
    margin-top: 6rem;
    padding-top: 6rem;

    h2 {
      font-size: 2.5rem;
    }

    .experience-item {
      padding: 1.5rem;
    }

    .experience-header {
      h3 {
        font-size: 1.6rem;
      }

      .company {
        font-size: 1.4rem;
      }
    }

    .contributions ul li {
      font-size: 1.3rem;
    }
  }

  @media (max-width: 360px) {
    .experience-item {
      padding: 1rem;
    }

    h2 {
      font-size: 2rem;
    }
  }
`;
