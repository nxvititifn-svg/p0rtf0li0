import ProjectCard from '../components/ui/ProjectCard';
import { projectsData } from '../data/data';

export default function Projects() {
  return (
    <>
      {/* 1. Projects List Section */}
      <section id="projects-list" className="card card-blue bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-blue text-2xl font-bold text-slate-900 pb-2 relative">
          ჩემი შექმნილი პროექტები
        </h2>
        <p className="section-desc text-slate-700 leading-relaxed">
          აქ წარმოდგენილია ჩემი სასწავლო და პრაქტიკული პროექტები, რომლებიც შევქმენი დამოუკიდებლად და კურსების ფარგლებში:
        </p>

        <div className="projects-container flex flex-col gap-8 mt-6">
          {projectsData.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* 2. Code Sample Section */}
      <section id="code-sample" className="card card-green bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-green text-2xl font-bold text-slate-900 pb-2 relative">
          კოდის ნიმუში (Python &amp; AI)
        </h2>
        <p className="section-desc text-slate-700 leading-relaxed">
          ქვემოთ მოცემულია ჩემი დაწერილი პატარა სკრიპტი, რომელიც AI მოდელს უკავშირდება კითხვა-პასუხისთვის:
        </p>

        <div className="code-window border border-slate-200 rounded-xl overflow-hidden shadow-sm mt-4">
          <div className="code-header-bar flex items-center justify-between p-3 bg-slate-100 border-b border-slate-200">
            <div className="code-window-dots flex items-center gap-1.5">
              <span className="code-dot code-dot-red w-3 h-3 rounded-full inline-block bg-red-500"></span>
              <span className="code-dot code-dot-yellow w-3 h-3 rounded-full inline-block bg-yellow-500"></span>
              <span className="code-dot code-dot-green w-3 h-3 rounded-full inline-block bg-green-500"></span>
            </div>
            <span className="code-file-label font-mono text-xs text-slate-500 font-semibold tracking-wider">
              assistant.py — Python 3
            </span>
          </div>
          <pre className="code-body p-5 font-mono text-sm leading-relaxed text-slate-800 bg-slate-50 overflow-x-auto"><code>{`# დიტო მერებაშვილი - მარტივი AI ასისტენტის სკრიპტი
import openai

def get_ai_answer(question):
    prompt = f"შენ ხარ დამხმარე სასკოლო რეპეტიტორი. ახსენი მარტივად: {question}"
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content

print(get_ai_answer("რა არის ნიუტონის პირველი კანონი?"))
`}</code></pre>
        </div>
      </section>
    </>
  );
}
