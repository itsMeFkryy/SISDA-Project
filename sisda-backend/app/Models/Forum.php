<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Forum extends Model
{
    protected $table = 'forum_posts'; 

    protected $guarded = [];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(ForumCategory::class, 'forum_category_id');
    }

    public function comments()
    {
        return $this->hasMany(ForumComment::class, 'forum_post_id');
    }
    public function likes()
    {
        return $this->hasMany(ForumLike::class, 'forum_post_id');
    }
}