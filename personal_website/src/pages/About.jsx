import { NavLink } from 'react-router-dom'

function About() {
  return (
    <div className="w-full">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-white">Hi, I'm Michael!</h1>
        <p className="mt-2 text-lg text-slate-300">
          I'm currently a student at Washington University in St. Louis studying Computer Science. 
          I'm born and raised in a humble town called Swampscott, Massachusetts and currently live in St. Louis, Missouri.
          </p>
      </header>
      <section className="mb-10">
        <p className="text-slate-300 leading-relaxed">
          I'm in a 3+1 program: I finished my undergraduate coursework in three years and I'm spending the fourth on a master's. I'll graduate in May 2027 with a B.S. and M.S. in Computer Science, plus minors in Human-Computer Interaction and Electrical Engineering. I like building full-stack web apps and the backend systems behind them, and I'm interested in how AI can be useful in everyday work.
        </p>
      </section>
      <section className="mb-10">
        <p className="text-slate-300 leading-relaxed">
          Last summer I was a software engineer intern at Zocdoc in New York, where I built a feature that helps healthcare providers fix failed payments. Now I'm back in St. Louis finishing my master's and working on the website and robot vision for WashU's robotics team, Ursaworks. I'm looking for full-time software engineering roles starting after I graduate.
        </p>
      </section>
      <section className="mb-10">
        <p className="text-slate-300 leading-relaxed">
          Check out my <NavLink to={'/experiences'} className="text-sky-400 hover:underline">experiences</NavLink> and <NavLink to={'/projects'} className="text-sky-400 hover:underline">projects</NavLink>!
        </p>
      </section>
    </div>
  )
}

export default About
