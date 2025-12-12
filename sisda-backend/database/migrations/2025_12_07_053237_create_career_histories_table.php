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
        Schema::create('career_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('company_name');
            $table->string('position'); // Jabatan
            $table->date('start_date');
            $table->date('end_date')->nullable(); // Nullable artinya "Masih Bekerja"
            $table->text('description')->nullable(); // Deskripsi pekerjaan
            $table->boolean('is_current')->default(false); // Penanda pekerjaan saat ini
            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('career_histories');
    }
};
