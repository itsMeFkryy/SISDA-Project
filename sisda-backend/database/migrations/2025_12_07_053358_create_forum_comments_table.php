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
    Schema::create('forum_comments', function (Blueprint $table) {
        $table->id();
        
        // SALAH (Penyebab Error):
        // $table->foreignId('forum_id')->constrained()->onDelete('cascade');
        
        // BENAR (Sesuai Database Kamu):
        // 1. Definisikan kolomnya dulu
        $table->unsignedBigInteger('forum_post_id'); 
        $table->unsignedBigInteger('user_id');

        // 2. Definisikan relasinya secara manual ke tabel 'forum_posts'
        $table->foreign('forum_post_id')->references('id')->on('forum_posts')->onDelete('cascade');
        $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');

        $table->text('content');
        $table->timestamps();
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('forum_comments');
    }
};
