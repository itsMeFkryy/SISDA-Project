<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::create('forum_likes', function (Blueprint $table) {
        $table->id();
        $table->unsignedBigInteger('user_id');
        
        // PENTING: Gunakan forum_post_id dan arahkan ke forum_posts
        $table->unsignedBigInteger('forum_post_id');
        $table->foreign('forum_post_id')->references('id')->on('forum_posts')->onDelete('cascade');
        
        $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        $table->timestamps();
        
        // Unique agar tidak double like
        $table->unique(['user_id', 'forum_post_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('forum_likes');
    }
};
