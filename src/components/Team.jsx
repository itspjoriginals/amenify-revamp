import React from "react";
import { Users } from "lucide-react";

const team = [
  { name: "Amit Sharma", role: "Founder & CEO", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Priya Verma", role: "Chief Designer", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Rahul Singh", role: "Head of Engineering", img: "https://randomuser.me/api/portraits/men/65.jpg" },
  { name: "Sneha Kapoor", role: "Client Success Lead", img: "https://randomuser.me/api/portraits/women/68.jpg" },
];

function Team() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 flex items-center justify-center gap-2"><Users className="h-7 w-7 text-blue-600" /> Meet Our Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col items-center bg-white rounded-2xl shadow p-6">
              <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full object-cover mb-4" />
              <div className="font-semibold text-lg">{member.name}</div>
              <div className="text-sm text-neutral-600">{member.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
