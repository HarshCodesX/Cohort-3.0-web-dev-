// export default function BlogPage({params}: {
//     params: {
//         postId: string
//     }
// }){
//     const postId = params.postId;
//     return <div>
//         Blog Page {postId}
//     </div>
// }

import axios from "axios";

export default async function BlogPage({params}: {
  params: Promise<{ postId: string }>;
}) {
  const {postId} = await params;
  const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  const data = response.data;

  return <div>
    Blog Page {postId}
    <br />
    <h1>{data.title}</h1>
    <p>{data.body}</p>
  </div>;
}