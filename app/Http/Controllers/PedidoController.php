<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pedido;
use Illuminate\Support\Facades\DB;

class PedidoController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array',
            'items.*.id' => 'required|exists:productos,id',
            'items.*.cantidad' => 'required|integer|min:1',
            'items.*.precio' => 'required|numeric'
        ]);

        // Usamos una transacción por seguridad de los datos
        DB::beginTransaction();
        try {
            // 1. Calcular el total general en el servidor
            $total = 0;
            foreach ($request->items as $item) {
                $total += $item['precio'] * $item['cantidad'];
            }

            // 2. Crear el registro del pedido principal
            $pedido = Pedido::create([
                'user_id' => $request->user()->id, // Id del usuario autenticado por Sanctum
                'total' => $total
            ]);

            // 3. Guardar los productos asociados en la tabla intermedia
            foreach ($request->items as $item) {
                $pedido->productos()->attach($item['id'], [
                    'cantidad' => $item['cantidad'],
                    'precio_unitario' => $item['precio']
                ]);
            }

            DB::commit();
            return response()->json(['message' => 'Pedido guardado con éxito', 'pedido_id' => $pedido->id], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'No se pudo procesar el pedido', 'details' => $e->getMessage()], 500);
        }
    }
}