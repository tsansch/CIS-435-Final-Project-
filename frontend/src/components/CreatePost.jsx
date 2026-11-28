import { useState } from "react";
import { supabase } from "../supabaseClient";

// Form for creating a new post. Calls onPostCreated after a successful save
// so the parent can refresh the post list.
function CreatePost({ user, onPostCreated }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim() || !content.trim()) {
            setErrorMessage("Please enter a title and some content.");
            return;
        }

        setErrorMessage("");
        setSubmitting(true);

        const { error } = await supabase.from("posts").insert({
            title: title.trim(),
            content: content.trim(),
            user_id: user.id,
        });

        setSubmitting(false);

        if (error) {
            console.error("Error creating post:", error.message);
            setErrorMessage(error.message);
            return;
        }

        setTitle("");
        setContent("");
        onPostCreated();
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "20px",
                marginBottom: "20px",
            }}
        >
            <h2 style={{ marginTop: 0 }}>Create a Post</h2>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={200}
            />

            <textarea
                className="form-control mb-3"
                placeholder="What's on your mind?"
                rows={4}
                value={content}
                onChange={(event) => setContent(event.target.value)}
            />

            {errorMessage && (
                <div className="alert alert-danger" role="alert">
                    {errorMessage}
                </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Posting..." : "Post"}
            </button>
        </form>
    );
}

export default CreatePost;
