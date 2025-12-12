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
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained(); // Admin pembuat berita
            $table->string('title');
            $table->string('slug')->unique(); // Untuk URL cantik (misal: judul-berita)
            $table->text('content');
            $table->string('image_url')->nullable();
            $table->string('category'); // Event, Lowongan, Berita
            $table->integer('views_count')->default(0);
            $table->timestamps();
        });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('news');
    }
};
