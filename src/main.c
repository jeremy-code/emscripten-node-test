#include <stdio.h>

#include <jpeglib.h>

#include <emscripten.h>

EMSCRIPTEN_KEEPALIVE
int add(int a, int b)
{
  return a + b;
}

EMSCRIPTEN_KEEPALIVE
int create_image()
{
  struct jpeg_compress_struct cinfo;
  struct jpeg_error_mgr jerr;
  cinfo.err = jpeg_std_error(&jerr);
  jpeg_create_compress(&cinfo);

  unsigned char *out_buffer;
  size_t out_size;

  jpeg_mem_dest(&cinfo, &out_buffer, &out_size);

  cinfo.image_width = 1;
  cinfo.image_height = 1;
  cinfo.input_components = 1;
  cinfo.in_color_space = JCS_GRAYSCALE;

  jpeg_set_defaults(&cinfo);

  jpeg_set_quality(&cinfo, 1, TRUE);

  cinfo.optimize_coding = TRUE;
  cinfo.write_JFIF_header = TRUE;

  jpeg_start_compress(&cinfo, TRUE);

  JSAMPLE pixel = 0;
  JSAMPROW row = &pixel;

  jpeg_write_scanlines(&cinfo, &row, 1);

  jpeg_finish_compress(&cinfo);
  jpeg_destroy_compress(&cinfo);

  free(out_buffer);

  return EXIT_SUCCESS;
}
