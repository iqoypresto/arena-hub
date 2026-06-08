import { Link } from "react-router";
import { useState } from "react";
import { Button } from "@/components/ui";
import PageTransition from "@/components/layout/PageTransition";
import FadeIn from "@/components/animations/FadeIn";
import { FiArrowLeft } from "react-icons/fi";
import ExperienceForm from "@/features/CreatePost/components/ExperienceForm";
import FindTeammatesForm from "@/features/CreatePost/components/FindTeammatesForm";
import VenueReviewForm from "@/features/CreatePost/components/VenueReviewForm";
import { FaBasketballBall, FaUsers, FaStar } from "react-icons/fa";

type PostType = "experience" | "teammates" | "review";

export default function CreatePost() {
  const [postType, setPostType] = useState<PostType>("experience");
  const formTitle = {
    experience: "Share Your Experience",
    teammates: "Find Teammates",
    review: "Venue Review",
  };
  return (
    <PageTransition>
      <section className="bg-slate-50">
        <div className="container-custom max-w-4xl">
          <FadeIn>
            {/* ==================================
              HEADER
          ================================== */}
            <div className="mb-8">
              <Link
                to="/app/community"
                className=" inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 "
              >
                <FiArrowLeft />
                Back to Community
              </Link>

              <h1 className="mt-4 text-4xl font-black text-slate-900">
                Create New Post
              </h1>

              <p className="mt-3 text-slate-500">
                Share your sports journey with the ArenaHub community.
              </p>
              <div className="mt-8">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Post Type
                </h3>

                <div className="grid gap-4 md:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setPostType("experience")}
                    className={`rounded-3xl border p-5 text-left transition-all ${postType === "experience" ? "border-lime-400 bg-lime-50" : "border-slate-200 bg-white"}`}
                  >
                    <FaBasketballBall className="mb-4 text-2xl" />

                    <h3 className="font-bold">Experience</h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Share your sports journey.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPostType("teammates")}
                    className={`rounded-3xl border p-5 text-left transition-all ${postType === "teammates" ? "border-lime-400 bg-lime-50" : "border-slate-200 bg-white"}`}
                  >
                    <FaUsers className="mb-4 text-2xl" />

                    <h3 className="font-bold">Find Teammates</h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Find players for your match.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPostType("review")}
                    className={`rounded-3xl border p-5 text-left transition-all ${postType === "review" ? "border-lime-400 bg-lime-50" : "border-slate-200 bg-white"}`}
                  >
                    <FaStar className="mb-4 text-2xl" />

                    <h3 className="font-bold">Venue Review</h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Review a venue you've visited.
                    </p>
                  </button>
                </div>
              </div>
            </div>
            <div className="mb-8 flex items-center gap-4 ">
              <img
                src="https://i.pravatar.cc/100"
                alt=""
                className="h-14 w-14 rounded-full "
              />
              <div>
                <h3 className="font-semibold">Muhammad Rifqi</h3>

                <p className="text-sm text-slate-500">
                  Posting to ArenaHub Community
                </p>
              </div>
            </div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold">{formTitle[postType]}</h2>

              <p className="mt-2 text-slate-500">Fill in the details below.</p>
            </div>

            {/* ==================================
              FORM CARD
          ================================== */}
            <form className="space-y-8">
              {postType === "experience" && <ExperienceForm />}

              {postType === "teammates" && <FindTeammatesForm />}

              {postType === "review" && <VenueReviewForm />}

              <div className="flex items-center justify-between pt-6">
                <p className="text-sm text-slate-500">Draft saved locally</p>

                <Button size="lg" className="min-w-45">
                  Publish Post
                </Button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
