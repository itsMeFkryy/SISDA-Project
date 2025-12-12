<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\News;
use Illuminate\Support\Str; 

class NewsController extends Controller
{
    public function index()
    {
        return response()->json(News::with('author')->latest()->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
            'category' => 'required'
        ]);

        News::create([
            'user_id' => auth()->id(), 
            'title' => $request->title,

            'slug' => Str::slug($request->title) . '-' . time(), 
            
            'content' => $request->input('content'),
            'category' => $request->category,
            'image_url' => $request->image_url,
            'views_count' => 0 
        ]);

        return response()->json(['message' => 'Berita berhasil diterbitkan']);
    }
    
    public function show($id)
    {
        $news = News::find($id);
        if($news) {
            $news->increment('views_count');
            return response()->json($news);
        }
        return response()->json(['message' => 'Not Found'], 404);
    }
}