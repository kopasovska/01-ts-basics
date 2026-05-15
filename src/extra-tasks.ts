// interface Post {
//   userId: number;
//   id: number;
//   title: string;
//   body: string;
// }

// const fetchPosts = async (): Promise<Post[] | []> => {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     if (response.ok) {
//       const posts = (await response.json()) as Post[];
//       return posts;
//     } else {
//       return [];
//     }
//   } catch (e) {
//     console.log(e);
//     return [];
//   }
// };

// const getPosts = async (): Promise<void> => {
//   try {
//     const posts: Post[] | [] = await fetchPosts();
//     posts.forEach((p) => {
//       console.log(p.title, p.body);
//     });
//   } catch (e) {
//     console.log(e);
//   }
// };

// getPosts();

//--------------------------------------------

const delayedSum = async (
  a: number,
  b: number,
  delay: number
): Promise<number> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(a + b), delay);
  });
};

delayedSum(1, 2, 500)
  .then((result) => delayedSum(result, 3, 500))
  .then((result) => console.log(result)); // має вивести 6

const users = [
  { name: "Alice", role: "admin" },
  { name: "Bob", role: "user" },
  { name: "Charlie", role: "admin" },
];

const groupBy = <T>(arr: T[], key: keyof T): Record<string, T[]> => {
  const result: Record<string, T[]> = {};
  for (const item of arr) {
    const keyValue = item[key] as unknown as string;

    if (!result[keyValue]) {
      result[keyValue] = [];
    }

    result[keyValue].push(item);
  }
  return result;
};

const grouped = groupBy(users, "role");
console.log(grouped);
// {
//   admin: [{ name: "Alice", role: "admin" }, { name: "Charlie", role: "admin" }],
//   user: [{ name: "Bob", role: "user" }]
// }
