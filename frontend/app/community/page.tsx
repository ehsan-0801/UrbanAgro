'use client';

import { FormEvent, useEffect, useState } from 'react';
import { MessageSquare, Send, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { platformApi } from '@/lib/api/platform';
import { getApiErrorMessage } from '@/lib/api/error';
import { useAuthStore } from '@/store/authStore';
import { CommunityPost } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function CommunityPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [postContent, setPostContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      const response = await platformApi.posts({ limit: 30 });
      setPosts(response.data?.data || []);
    } catch {
      toast.error('Could not load community posts');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isAuthenticated) {
      toast.error('Sign in to post in the community');
      return;
    }
    if (!postContent.trim()) {
      return;
    }

    try {
      setIsPosting(true);
      await platformApi.createPost({ postContent: postContent.trim() });
      setPostContent('');
      toast.success('Post shared');
      loadPosts();
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not create post'));
    } finally {
      setIsPosting(false);
    }
  };

  const handleDelete = async (post: CommunityPost) => {
    try {
      await platformApi.deletePost(post.id);
      toast.success('Post deleted');
      setPosts((current) => current.filter((item) => item.id !== post.id));
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, 'Could not delete post'));
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf4]">
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-wide text-[#1f7a4d]">
            Community
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-black">
            Urban farming forum
          </h1>
          <p className="mt-2 max-w-2xl text-black">
            Share growing notes, ask questions, and keep the local farming loop
            active.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageSquare className="h-5 w-5 text-green-700" />
              Share an update
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="grid gap-3">
              <textarea
                value={postContent}
                onChange={(event) => setPostContent(event.target.value)}
                placeholder={
                  isAuthenticated
                    ? 'What are you growing, learning, or troubleshooting?'
                    : 'Sign in to join the conversation'
                }
                disabled={!isAuthenticated}
                className="min-h-28 rounded-lg border border-black/30 bg-white p-3 text-black shadow-sm placeholder:text-black/55 focus:border-black focus:outline-none focus:ring-2 focus:ring-[#1f7a4d]/25 disabled:bg-slate-100"
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="flex items-center gap-2"
                  isLoading={isPosting}
                  disabled={!isAuthenticated}
                >
                  <Send className="h-4 w-4" />
                  Post
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {posts.map((post) => {
            const canDelete = user?.role === 'ADMIN' || user?.id === post.userId;
            return (
              <Card key={post.id}>
                <CardContent>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-950">
                        {post.user?.name || 'Community member'}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDistanceToNow(new Date(post.postDate), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(post)}
                        className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete post"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-slate-700">
                    {post.postContent}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {!isLoading && posts.length === 0 && (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center text-slate-600">
            No community posts yet.
          </div>
        )}
      </div>
    </div>
  );
}
