// import React, { useEffect, useState } from 'react';
// import API_BASE, { getAuthToken } from '../api';

// export default function ProfilePreview(){
//   const [profile, setProfile] = useState(null);
//   useEffect(()=>{
//     const load = async () => {
//       const token = getAuthToken();
//       const res = await fetch(`${API_BASE}/profiles/me`, { headers:{ Authorization:`Bearer ${token}` } });
//       if (res.ok) setProfile(await res.json());
//     }
//     load();
//   },[]);

//   if (!profile) return <div>No profile to preview</div>;

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
//       <header className="mb-4">
//         <h1 className="text-3xl font-bold">{profile.name}</h1>
//         <p className="text-sm">{profile.email}</p>
//         <a href={profile.github} className="text-blue-600">{profile.github}</a>
//       </header>
//       <section className="mb-4">
//         <h2 className="font-semibold">Skills</h2>
//         <div className="flex gap-2 flex-wrap">{(profile.skills||[]).map((s,i)=>(<span key={i} className="px-2 py-1 bg-gray-100 rounded">{s}</span>))}</div>
//       </section>
//       <section>
//         <h2 className="font-semibold">Projects</h2>
//         {(profile.projects||[]).map((p,i)=>(
//           <div key={i} className="border p-3 rounded mb-2">
//             <h3 className="font-bold">{p.title}</h3>
//             <p>{p.description}</p>
//             <a href={p.link} className="text-blue-600">{p.link}</a>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// }



import React, { useEffect, useState } from 'react';
import API_BASE, { getAuthToken } from '../api';

export default function ProfilePreview() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const load = async () => {
      const token = getAuthToken();
      const res = await fetch(`${API_BASE}/profiles/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setProfile(await res.json());
    };
    load();
  }, []);

  if (!profile)
    return (
      <div className="max-w-2xl mx-auto mt-12 text-center text-gray-500">
        No profile to preview
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg mt-10 font-sans">
      <header className="mb-8 border-b pb-4">
        <h1 className="text-4xl font-extrabold text-gray-900">{profile.name}</h1>
        <p className="text-gray-600 mt-1">{profile.email}</p>
        {profile.github && (
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-blue-600 hover:underline"
          >
            {profile.github}
          </a>
        )}
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {(profile.skills || []).map((skill, i) => (
            <span
              key={i}
              className="px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Projects</h2>
        {(profile.projects || []).map((project, i) => (
          <div
            key={i}
            className="border border-gray-300 p-5 rounded-lg mb-5 hover:shadow-md transition-shadow duration-300"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {project.title}
            </h3>
            <p className="text-gray-700 mb-2">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {project.link}
            </a>
          </div>
        ))}
      </section>
    </div>
  );
}
