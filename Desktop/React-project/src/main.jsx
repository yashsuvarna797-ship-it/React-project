import { createRoot } from "react-dom/client"

const root = createRoot(document.getElementById("root"))

root.render(
  <div>
    <Image />
    <Page />
    <Footer />
  </div>
)


function Image(){
  return (

      <header>
        <img alt="react-logo" src="src/assets/react.svg" width="70px"></img> 
      </header>

  )
}
function Page(){
  return (
    
      <main>
        <h1>Reasons I'm excited to learn React.</h1>
        <ol>
              <li>React is a popular library, so I will be able to
              fit in with all the coolest devs out there! 😎</li>
              <li>I am more likely to get a job as a front end developer
              if I know React</li>
        </ol>
      </main>
      
    
  )
}

function Footer(){
  return (

      <footer>
        © 2026 Suvarna development. All rights reserved.
      </footer>

  )
}