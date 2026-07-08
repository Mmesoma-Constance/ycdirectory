import StartupCard from "@/components/StartupCard";
import SearchForm from "../../components/SearchForm";

export default async function page({searchParams}: {
  searchParams: Promise<{ query?: string }>
}) {

  const query = (await searchParams).query;

  const posts = [{
    _createdAt: new Date(),
    views: 55,
    author: {_id: 1, name: "John Doe"},
    _id: 1,
    description: "This is a description of Startup 1",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
    category: "Robots",
    title: "We Robots",
  },
  ]
  return (
    <>
    <section className="pink_container pattern">
      <h1 className="heading">Pitch your Startup, <br /> Connect with Entrepreneurs </h1>
      <p className="sub-heading max-w-3xl!">
        Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions.
      </p>

      <SearchForm query={query} />
    </section>

    <section className="section_container">
    <p className="text-30-semibold">
      {query ? `Search results for "${query}"` : "All Startups"}
    </p>

    <ul className="mt-7 card_grid">
      { posts?.length > 0 ?  (
       posts.map((post: StartupCardType, index: number) => (
       
        <StartupCard key={post._id} post={post} />
      ))
    ) : (
      <p className="no_results">No startups found.</p>
    )}
    </ul>
    </section>
    </>
  );
}