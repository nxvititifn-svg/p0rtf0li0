import profileImg from '../assets/profile.jpg';
import Badge from '../components/ui/Badge';
import { skillsMatrixData, goalsData, faqData } from '../data/data';

export default function About() {
  return (
    <>
      {/* 1. Bio Section with Refined Split Layout */}
      <section id="bio" className="card card-blue bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-10">
          <div className="flex-1 flex flex-col gap-4 text-left">
            <h2 className="section-title section-title-blue text-2xl font-bold text-slate-900 pb-2 relative">
              ჩემს შესახებ
            </h2>
            <div className="flex flex-col gap-3 text-slate-700 leading-relaxed text-base">
              <p>
                მე ვარ <strong>დიტო მერებაშვილი</strong>, 15 წლის დამწყები AI და ვებ-დეველოპერი თბილისიდან, საქართველო.
                პროგრამირებას ვსწავლობ ბოლო 2 წელია და განსაკუთრებით მიყვარს ხელოვნური ინტელექტის სფერო.
              </p>
              <p>
                ვიწყებ <strong>Python-ის საფუძვლებით</strong>, ვსწავლობ HTML, CSS და JavaScript-ს ვებ ტექნოლოგიებისთვის.
                ჩემი გრძელვადიანი მიზანია გავხდე სრულფასოვანი AI-ორიენტირებული ფულ-სტეკ დეველოპერი, ვინც ერთნაირად კარგად
                ფლობს frontend-ს, backend-ს და AI ინტეგრაციას.
              </p>
              <p>
                მჯერა, რომ <strong>ტექნოლოგია + კრეატიულობა</strong> შეიძლება შეიქმნას ნამდვილად სასარგებლო და საინტერესო პროდუქტები.
                ამიტომ ვცდილობ ყოველი ახალი ცოდნა გამოვიყენო პრაქტიკულ პეტ-პროექტებში.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center flex-shrink-0 self-center md:self-start">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-500 via-indigo-400 to-emerald-400 rounded-full blur-md opacity-50 group-hover:opacity-85 transition duration-500"></div>
              <img
                src={profileImg}
                alt="დიტო მერებაშვილი"
                className="relative profile-avatar w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-2xl transition-all duration-300 group-hover:scale-105"
              />
            </div>
            <p className="profile-caption mt-3 text-xs sm:text-sm text-slate-500 font-medium italic text-center">
              დიტო მერებაშვილი — სწავლა და კოდირება
            </p>
          </div>
        </div>
      </section>

      {/* 2. Skills Matrix Section */}
      <section id="skills-matrix" className="card card-green bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-green text-2xl font-bold text-slate-900 pb-2 relative">
          უნარებისა და ცოდნის დონე
        </h2>
        <div className="table-responsive w-full overflow-x-auto mt-4">
          <table className="data-table w-full border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
            <caption className="text-lg font-bold text-slate-900 mb-3 text-left">
              ტექნოლოგიური უნარების შეჯამება
            </caption>
            <thead>
              <tr className="table-row">
                <th scope="col" className="table-head-cell bg-slate-50 text-slate-900 font-bold p-4 text-left border-b border-slate-200">
                  მიმართულება
                </th>
                <th scope="col" className="table-head-cell bg-slate-50 text-slate-900 font-bold p-4 text-left border-b border-slate-200">
                  ტექნოლოგია
                </th>
                <th scope="col" className="table-head-cell bg-slate-50 text-slate-900 font-bold p-4 text-left border-b border-slate-200">
                  დონე
                </th>
                <th scope="col" className="table-head-cell bg-slate-50 text-slate-900 font-bold p-4 text-left border-b border-slate-200">
                  რას ვაკეთებ
                </th>
              </tr>
            </thead>
            <tbody>
              {skillsMatrixData.map((row, idx) => (
                <tr key={idx} className="table-row hover:bg-blue-50/50 transition-colors">
                  <td className="table-cell p-4 border-b border-slate-200" data-label="მიმართულება">
                    {row.area}
                  </td>
                  <td className="table-cell table-cell-tech font-bold text-blue-600 p-4 border-b border-slate-200" data-label="ტექნოლოგია">
                    {row.tech}
                  </td>
                  <td className="table-cell p-4 border-b border-slate-200" data-label="დონე">
                    <Badge variant={row.levelBadge}>{row.level}</Badge>
                  </td>
                  <td className="table-cell p-4 border-b border-slate-200 text-slate-600" data-label="რას ვაკეთებ">
                    {row.what}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Goals Section */}
      <section id="goals" className="card card-yellow bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-yellow text-2xl font-bold text-slate-900 pb-2 relative">
          ჩემი მიზნები
        </h2>
        <ol className="goals-list flex flex-col gap-4 mt-4">
          {goalsData.map((goal, i) => (
            <li
              key={goal.id}
              className={`goal-item goal-item-${goal.color} flex items-start gap-4 p-4 bg-white border border-slate-200 rounded-xl shadow-sm`}
            >
              <span
                className={`goal-number w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-${goal.color}-50 text-${goal.color}-600 border border-${goal.color}-200`}
              >
                {i + 1}
              </span>
              <span className="goal-text text-base text-slate-700 leading-relaxed">
                {goal.text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. FAQ Section */}
      <section id="faq" className="card card-purple bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-purple text-2xl font-bold text-slate-900 pb-2 relative">
          ხშირად დასმული კითხვები (FAQ)
        </h2>
        <div className="faq-list flex flex-col gap-4 mt-4">
          {faqData.map(f => (
            <details key={f.id} className="faq-item bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <summary className="faq-summary font-semibold text-slate-900 cursor-pointer flex items-center justify-between text-base">
                <span>{f.question}</span>
                <span className="faq-icon text-lg font-bold text-blue-600">+</span>
              </summary>
              <p className="faq-answer mt-3 pt-3 border-t border-dashed border-slate-200 text-slate-700 leading-relaxed">
                {f.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
