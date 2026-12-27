# M006 GPU rendering and performance (`v0.0.1`)

This example exercises the M006 GPU rendering and performance goals in [the milestone plan](../../docs/milestone/m006-gpu-rendering-and-performance.md): Direct3D 11 (hardware with WARP fallback), Vulkan 1.1 (with Blend2D CPU fallback), `AVOCET_GUI_RENDERER` selection, batched solid rectangle drawing, dirty-region redraw, and text/layout caching across 1,000 declarative nodes.

## Run

Build the native library for your platform using the [M003 build instructions](../m003/README.md), then run from the repository root:

```sh
avocet run examples/m006
```

Press `Space` (or click **Mutate 1 node**) to update one node out of 1,000 and display the measured frame CPU time. Press `Ctrl+D` (or click **Dark** / **Light**) to toggle the theme.

### Force CPU or GPU renderer

```sh
# Windows (PowerShell)
$env:AVOCET_GUI_RENDERER = "gpu"; avocet run examples/m006
$env:AVOCET_GUI_RENDERER = "cpu"; avocet run examples/m006

# Linux
AVOCET_GUI_RENDERER=gpu avocet run examples/m006
AVOCET_GUI_RENDERER=cpu avocet run examples/m006
```

## Headless smoke test and benchmark

```sh
avocet check examples/m006
avocet run examples/m006 -- --smoke
avocet run examples/m006 -- --bench
```

- `--smoke` renders a multi-primitive scene (solid & rounded rectangles, linear & radial gradients, clip, opacity layer, image, and multilingual text) and checks that updating 1 of 1,000 nodes recomputes at most 2 text measurements (the changed row and status label).
- `--bench` measures minimal README-scene first-frame latency, 100 iterations of single-node mutation across 1,000 nodes (split into `layout` and `present`), and idle redraw count (`0`).

See [the M006 performance report](../../docs/reports/m006-performance.md) for measured Windows D3D11 vs CPU results and Linux Vulkan verification notes.
