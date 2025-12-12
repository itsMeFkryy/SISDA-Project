<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use App\Models\AlumniProfile;
use App\Models\Forum;         // Pastikan Model Forum (tabel forum_posts) diimport
use App\Models\ForumComment;  // Pastikan Model Comment diimport
use App\Models\ForumLike;     // Pastikan Model Like diimport
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Gunakan Transaction biar nge-seednya cepat dan aman
        DB::beginTransaction();

        try {
            // 1. Buat Role
            $roleAdmin = Role::firstOrCreate(['name' => 'admin']);
            $roleAlumni = Role::firstOrCreate(['name' => 'alumni']);
            $roleMhs = Role::firstOrCreate(['name' => 'mahasiswa']);

            // 2. Buat Kategori Forum
            $catGeneral = DB::table('forum_categories')->updateOrInsert(['id' => 1], ['name' => 'General', 'slug' => 'general', 'created_at' => now(), 'updated_at' => now()]);
            $catLoker = DB::table('forum_categories')->updateOrInsert(['id' => 2], ['name' => 'Lowongan Kerja', 'slug' => 'loker', 'created_at' => now(), 'updated_at' => now()]);
            $catSantai = DB::table('forum_categories')->updateOrInsert(['id' => 3], ['name' => 'Diskusi Santai', 'slug' => 'santai', 'created_at' => now(), 'updated_at' => now()]);

            // 3. Buat User ADMIN
            if (!User::where('email', 'admin@sisda.com')->exists()) {
                User::create([
                    'name' => 'Super Admin',
                    'email' => 'admin@sisda.com',
                    'password' => Hash::make('password123'),
                    'role_id' => $roleAdmin->id,
                    'photo_url' => 'https://ui-avatars.com/api/?name=Admin+SiSDA&background=0D8ABC&color=fff'
                ]);
            }

            // 4. DATA DUMMY ALUMNI YANG "RAMAI"
            $alumniData = [
                ['name' => 'Budi Santoso', 'email' => 'budi@alumni.com', 'prodi' => 'Teknik Informatika', 'job' => 'Senior Backend Dev', 'company' => 'Tokopedia', 'year' => '2019'],
                ['name' => 'Siti Aminah', 'email' => 'siti@alumni.com', 'prodi' => 'Sistem Informasi', 'job' => 'HR Manager', 'company' => 'Shopee', 'year' => '2018'],
                ['name' => 'Rudi Hermawan', 'email' => 'rudi@alumni.com', 'prodi' => 'Manajemen', 'job' => 'Digital Marketer', 'company' => 'Gojek', 'year' => '2020'],
                ['name' => 'Dewi Persik', 'email' => 'dewi@alumni.com', 'prodi' => 'Akuntansi', 'job' => 'Auditor', 'company' => 'PwC Indonesia', 'year' => '2017'],
                ['name' => 'Andi Wijaya', 'email' => 'andi@alumni.com', 'prodi' => 'Teknik Sipil', 'job' => 'Project Manager', 'company' => 'Waskita Karya', 'year' => '2016'],
                ['name' => 'Rina Nose', 'email' => 'rina@alumni.com', 'prodi' => 'Ilmu Komunikasi', 'job' => 'Content Creator', 'company' => 'Freelance', 'year' => '2021'],
                ['name' => 'Dedi Mulyadi', 'email' => 'dedi@alumni.com', 'prodi' => 'Hukum', 'job' => 'Legal Staff', 'company' => 'Astra International', 'year' => '2019'],
            ];

            $createdUsers = [];

            foreach ($alumniData as $data) {
                if (!User::where('email', $data['email'])->exists()) {
                    $user = User::create([
                        'name' => $data['name'],
                        'email' => $data['email'],
                        'password' => Hash::make('password123'),
                        'role_id' => $roleAlumni->id,
                        // Pakai UI Avatars biar ada fotonya langsung
                        'photo_url' => 'https://ui-avatars.com/api/?name=' . urlencode($data['name']) . '&background=random&color=fff'
                    ]);

                    // Buat Profil Alumni
                    AlumniProfile::create([
                        'user_id' => $user->id,
                        'nim' => '100' . rand(1000000, 9999999),
                        'graduation_year' => $data['year'],
                        'prodi' => $data['prodi'],
                        'phone' => '0812' . rand(10000000, 99999999),
                        'address' => 'Jakarta, Indonesia',
                        'status' => 'verified',
                        'current_job' => $data['job'],
                        'company' => $data['company']
                    ]);

                    $createdUsers[] = $user;
                }
            }

            // 5. BUAT POSTINGAN FORUM BIAR RAMAI
            // Kita ambil user yang baru dibuat untuk posting
            $users = User::where('role_id', $roleAlumni->id)->get();
            
            if($users->count() > 0) {
                $postsData = [
                    [
                        'title' => 'Lowongan Backend Developer (Laravel) di Tokopedia',
                        'content' => "Halo rekan alumni, tim saya di Tokopedia sedang mencari Backend Dev.\nSyarat: Paham Laravel, MySQL, dan Redis.\nSilakan DM saya atau kirim CV ke email kantor.",
                        'cat_id' => 2, // Loker
                        'user_idx' => 0 // Budi
                    ],
                    [
                        'title' => 'Reuni Akbar Angkatan 2018-2020',
                        'content' => 'Teman-teman, ada wacana buat ngadain reuni kecil-kecilan bulan depan di Cafe Kopi Kenangan. Siapa yang mau ikut list di komentar ya!',
                        'cat_id' => 1, // General
                        'user_idx' => 1 // Siti
                    ],
                    [
                        'title' => 'Sharing Gaji Fresh Graduate 2024',
                        'content' => 'Mau tanya dong, standar gaji fresh graduate IT di Jakarta sekarang range berapa ya? Ada tawaran 6jt apakah worth it?',
                        'cat_id' => 3, // Santai
                        'user_idx' => 5 // Rina (Fresh grad ceritanya)
                    ],
                    [
                        'title' => 'Info Seminar Digital Marketing Gratis',
                        'content' => 'Buat yang mau belajar ads, besok ada webinar gratis dari Google. Link pendaftaran saya taruh di komentar.',
                        'cat_id' => 1, // General
                        'user_idx' => 2 // Rudi
                    ],
                    [
                        'title' => 'Hiring: HR Staff untuk Shopee',
                        'content' => 'Urgent hiring! Penempatan Jakarta Selatan. Diutamakan alumni psikologi atau manajemen.',
                        'cat_id' => 2, // Loker
                        'user_idx' => 1 // Siti
                    ]
                ];

                foreach ($postsData as $postData) {
                    $author = $users[$postData['user_idx']] ?? $users->first();
                    
                    $forum = Forum::create([
                        'user_id' => $author->id,
                        'forum_category_id' => $postData['cat_id'],
                        'title' => $postData['title'],
                        'content' => $postData['content'],
                        'views_count' => rand(50, 500),
                        'created_at' => now()->subHours(rand(1, 48)) // Waktu acak mundur
                    ]);

                    // 6. KASIH KOMENTAR & LIKE OTOMATIS
                    // Random 3 user lain untuk komen
                    $randomCommenters = $users->where('id', '!=', $author->id)->random(min(3, $users->count()-1));
                    
                    foreach ($randomCommenters as $commenter) {
                        // Create Like
                        ForumLike::create([
                            'user_id' => $commenter->id,
                            'forum_post_id' => $forum->id
                        ]);

                        // Create Comment
                        $comments = ['Mantap infonya kak!', 'Wah menarik nih', 'Cek DM ya kak', 'Up up up!', 'Terima kasih sharingnya'];
                        ForumComment::create([
                            'user_id' => $commenter->id,
                            'forum_post_id' => $forum->id,
                            'content' => $comments[array_rand($comments)],
                            'created_at' => now()->subMinutes(rand(10, 300))
                        ]);
                    }
                }
            }
            
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }
}