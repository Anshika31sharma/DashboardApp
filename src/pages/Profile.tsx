import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Loader2, ArrowLeft } from "lucide-react";

type ProfileType = {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
};

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setProfile({
        name: "Ervin Howell",
        username: "ervin.h",
        email: "ervinhowell@gmail.com",
        phone: "96068 12345",
        website: "ervin.dev",
        company: { name: "Tech Solutions" },
        address: {
          street: "Victor Plains",
          suite: "Suite 879",
          city: "Wisokyburgh",
          zipcode: "90566",
        },
      });
      setLoading(false);
    }, 1500);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="animate-spin text-gray-600" size={40} />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        No profile found.
      </div>
    );
  }
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen ">
      <main className="max-w-4xl mx-auto ">
        <div className="flex items-center gap-3 text-gray-700 mb-6 cursor-pointer hover:text-gray-900">
          <Link to="/">
            <ArrowLeft size={18} />
          </Link>
          <h2 className="font-semibold text-lg">Welcome, {profile.name}</h2>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="bg-gray-300 rounded-full w-20 h-20 flex items-center justify-center text-3xl font-semibold            text-gray-600">
              {initials}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-600">
                {profile.name}
              </h1>
              <p className="text-gray-500">{profile.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
            <div>
              <label className="block mb-1 text-xs font-semibold text-gray-400 uppercase">
                User ID
              </label>
              <input
                readOnly
                value="12345687"
                className="w-full bg-gray-100 rounded px-3 py-2 text-sm cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block mb-1 text-xs font-semibold text-gray-400 uppercase">
                Name
              </label>
              <input
                readOnly
                value={profile.name}
                className="w-full bg-gray-100 rounded px-3 py-2 text-sm cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block mb-1 text-xs font-semibold text-gray-400 uppercase">
                Email ID
              </label>
              <input
                readOnly
                value={profile.email}
                className="w-full bg-gray-100 rounded px-3 py-2 text-sm cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block mb-1 text-xs font-semibold text-gray-400 uppercase">
                Address
              </label>
              <input
                readOnly
                value={`${profile.address.suite}, ${profile.address.street}, ${profile.address.city}`}
                className="w-full bg-gray-100 rounded px-3 py-2 text-sm cursor-not-allowed truncate"
                title={`${profile.address.suite}, ${profile.address.street}, ${profile.address.city} - ${profile.address.zipcode}`}
              />
            </div>

            <div>
              <label className="block mb-1 text-xs font-semibold text-gray-400 uppercase">
                Phone
              </label>
              <input
                readOnly
                value={profile.phone}
                className="w-full bg-gray-100 rounded px-3 py-2 text-sm cursor-not-allowed"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
