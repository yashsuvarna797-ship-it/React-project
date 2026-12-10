import { createRoot } from "react-dom/client"


const root = createRoot(document.getElementById("root"))

root.render(
  <>
  
    <Page />

  </>
)

function Header(){
  return (
        <header className="my-header">
          <img alt="react-logo" src="src/assets/react.svg" className="logo-img"></img>
          <nav>
            <ul className="nav-list">
              <li>Pricing</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </nav>
        </header>
  )
}

function MainContent(){
  return (
        <main className="main">
          <h1>Reasons I'm excited to learn React.</h1>
          <ol>
              <li>React is a popular library, so I will be able to fit in with all the coolest devs out there! 😎</li>
              <li>I am more likely to get a job as a front end developer if I know React.</li>
              <li>React makes it easier to build interactive websites.</li>
              <li>I can break complicated user interfaces into smaller, reusable components.</li>
              <li>I can build modern web applications instead of just static websites.</li>
              <li>React has a huge community, so there's plenty of help and resources when I get stuck.</li>
              <li>I can use React to build projects that I can showcase in my portfolio.</li>
              <li>I can connect React with backend technologies like Django to build full-stack applications.</li>
              <li>Learning React will help me understand how modern frontend applications work.</li>
              <li>I can eventually explore React Native and build mobile applications.</li>
          </ol>
        </main>
  )
}

function Footer(){
  return (
        <footer className="footer">
          © 2026 Suvarna development. All rights reserved.
        </footer>
  )
}

function Page(){
  return (
      <>
      <Header />
      <MainContent />
      <Footer />
      </>
  )
}

