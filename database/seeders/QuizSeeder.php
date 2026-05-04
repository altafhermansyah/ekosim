<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class QuizSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $quizData = [
            [
                "question" => "Apa yang terjadi pada harga keseimbangan jika permintaan meningkat sementara penawaran tetap?",
                "options" => ["Harga turun", "Harga naik", "Harga tetap", "Harga menjadi nol"],
                "correct" => 1,
                "explanation" => "Ketika permintaan meningkat (kurva demand bergeser ke kanan) sementara penawaran tetap, harga keseimbangan akan naik. Ini karena lebih banyak konsumen menginginkan barang yang sama, sehingga terjadi kompetisi yang mendorong harga naik."
            ],
            [
                "question" => "Inflasi adalah...",
                "options" => [
                    "Penurunan harga barang secara umum",
                    "Kenaikan harga barang secara terus-menerus",
                    "Kenaikan harga satu barang saja",
                    "Stabilitas harga barang"
                ],
                "correct" => 1,
                "explanation" => "Inflasi adalah kenaikan harga barang dan jasa secara umum dan terus-menerus dalam periode tertentu. Inflasi mengurangi daya beli uang. Bank Indonesia menargetkan inflasi 2-4% per tahun."
            ],
            [
                "question" => "PDB (Produk Domestik Bruto) mengukur...",
                "options" => [
                    "Jumlah penduduk suatu negara",
                    "Total ekspor suatu negara",
                    "Nilai total barang dan jasa yang diproduksi dalam suatu negara",
                    "Jumlah uang yang beredar"
                ],
                "correct" => 2,
                "explanation" => "PDB mengukur nilai total semua barang dan jasa akhir yang diproduksi dalam wilayah suatu negara selama periode tertentu (biasanya satu tahun). PDB Indonesia pada 2023 mencapai sekitar Rp 17.000 triliun."
            ],
            [
                "question" => "Dalam pasar persaingan sempurna, ciri khasnya adalah...",
                "options" => [
                    "Hanya ada satu penjual",
                    "Banyak penjual dan pembeli, produk homogen",
                    "Produk sangat terdiferensiasi",
                    "Pemerintah mengatur harga"
                ],
                "correct" => 1,
                "explanation" => "Pasar persaingan sempurna ditandai oleh banyak penjual dan pembeli, produk yang homogen (seragam), informasi yang sempurna, dan kebebasan masuk-keluar pasar. Contoh nyata: pasar beras tradisional."
            ],
            [
                "question" => "Elastisitas harga permintaan yang elastis (|Ed| > 1) berarti...",
                "options" => [
                    "Permintaan tidak berubah saat harga berubah",
                    "Permintaan sangat sensitif terhadap perubahan harga",
                    "Harga tidak berpengaruh sama sekali",
                    "Permintaan selalu naik"
                ],
                "correct" => 1,
                "explanation" => "Elastisitas > 1 berarti permintaan sangat responsif terhadap perubahan harga. Contoh: barang mewah. Jika harga naik 10%, permintaan bisa turun lebih dari 10%. Barang kebutuhan pokok cenderung inelastis."
            ],
            [
                "question" => "Kebijakan moneter ekspansif dilakukan dengan cara...",
                "options" => [
                    "Menaikkan suku bunga",
                    "Menurunkan suku bunga dan menambah jumlah uang beredar",
                    "Menaikkan pajak",
                    "Mengurangi belanja pemerintah"
                ],
                "correct" => 1,
                "explanation" => "Kebijakan moneter ekspansif bertujuan merangsang ekonomi dengan menurunkan suku bunga dan menambah jumlah uang beredar. Ini mendorong investasi dan konsumsi. Dilakukan saat ekonomi lesu atau resesi."
            ],
            [
                "question" => "Surplus konsumen adalah...",
                "options" => [
                    "Keuntungan produsen",
                    "Selisih antara yang konsumen bersedia bayar dengan harga pasar",
                    "Selisih ekspor dan impor",
                    "Kelebihan stok barang"
                ],
                "correct" => 1,
                "explanation" => "Surplus konsumen adalah selisih antara harga maksimum yang bersedia dibayar konsumen dengan harga pasar aktual. Semakin rendah harga pasar, semakin besar surplus konsumen."
            ],
            [
                "question" => "Oligopoli ditunjukkan oleh contoh industri...",
                "options" => [
                    "Pasar beras tradisional",
                    "PLN (listrik)",
                    "Telekomunikasi (Telkomsel, Indosat, XL)",
                    "Restoran kecil"
                ],
                "correct" => 2,
                "explanation" => "Oligopoli adalah struktur pasar yang didominasi oleh beberapa perusahaan besar. Industri telekomunikasi Indonesia adalah contoh klasik oligopoli, di mana beberapa pemain besar menguasai mayoritas pasar."
            ]
        ];

        // Looping untuk setiap pertanyaan
        foreach ($quizData as $data) {
            // 1. Insert ke tabel questions dan ambil ID-nya
            $questionId = DB::table('questions')->insertGetId([
                'question_text' => $data['question'],
                'explanation'   => $data['explanation'],
                'created_at'    => Carbon::now(),
            ]);

            // 2. Looping untuk setiap pilihan jawaban dari pertanyaan tersebut
            foreach ($data['options'] as $index => $optionText) {
                DB::table('options')->insert([
                    'q_id' => $questionId,
                    'option_text' => $optionText,
                    // Jika index loop sama dengan nilai 'correct', maka set true (1), selain itu false (0)
                    'is_correct'  => ($index === $data['correct']),
                ]);
            }
        }
    }
}
