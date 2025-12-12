<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Forum;         
use App\Models\ForumLike;
use App\Models\ForumComment;
use App\Models\User;         

class ForumController extends Controller
{

    public function index()
    {
        $posts = Forum::with(['user', 'category', 'comments.user']) 
            ->withCount(['likes', 'comments']) 
            ->withExists(['likes as is_liked' => function ($query) {
                $query->where('user_id', auth()->id());
            }])
            ->latest()
            ->get();

        return response()->json($posts);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
            'forum_category_id' => 'required|exists:forum_categories,id' 
        ]);

        $forum = Forum::create([
            'user_id' => auth()->id(),
            'title' => $request->title,
            'content' => $request->input('content'),
            'forum_category_id' => $request->forum_category_id,
            'views_count' => 0 
        ]);

        return response()->json([
            'message' => 'Berhasil posting', 
            'data' => $forum->load(['user', 'category']) 
        ]);
    }

    public function toggleLike($id)
    {
        $forum = Forum::findOrFail($id);
        
        $existingLike = ForumLike::where('user_id', auth()->id())
                                 ->where('forum_post_id', $id) 
                                 ->first();

        if ($existingLike) {
            $existingLike->delete(); 
            return response()->json(['status' => 'unliked']);
        } else {
            ForumLike::create([
                'user_id' => auth()->id(),
                'forum_post_id' => $id 
            ]);
            return response()->json(['status' => 'liked']);
        }
    }

    public function storeComment(Request $request, $id)
    {
        $request->validate(['content' => 'required']);

        Forum::findOrFail($id);

        $comment = ForumComment::create([
            'user_id' => auth()->id(),
            'forum_post_id' => $id, 
            'content' => $request->input('content')
        ]);

        return response()->json($comment->load('user')); 
    }
    
    public function suggestions()
    {
        $users = User::with('alumniProfile') 
                ->where('id', '!=', auth()->id())
                ->inRandomOrder()
                ->take(5)
                ->get();

        return response()->json($users);
    }
}