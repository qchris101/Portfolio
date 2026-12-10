import { Link } from "react-router"

const projects = [
  {
    title: "Weather App",
    description: "A web application that displays weather information for different locations using a weather API."
  },
  {
    title: "Finances Tracker",
    description: "A web application that helps users track their finances, including income, expenses, and budgeting."
  }
]
export default function ProjectsPage() {
  return (
    <> 
    <div className="flex flex-col items-center justify-center min-h-screen py-2">

      <h1 className="text-4xl font-bold text-white mb-4">Projects Page</h1>
      <p className="text-lg text-gray-400 mb-4">Here are some of the projects I have worked on.</p>
      <div className="flex flex-wrap gap-4 mb-4">

        {projects.map((project, index) => (
          <div key={index} className="bg-white p-4 rounded shadow-md">
            <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
            <p className="text-gray-600">{project.description}</p>
          </div>
        ))}
      </div>
    <section className="bg-white p-2 rounded mt-2">

    <Link to="/projects/client-showcase" className="btn btn-outline max-w-md">
          Client Showcase.
    </Link>
      
    </section>
    </div>
    </>
    
  )
}