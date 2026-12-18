package config

import "testing"

func TestLoad(t *testing.T) {
	tests := map[string]struct {
		port    string
		want    string
		wantErr bool
	}{
		"default when unset": {port: "", want: "8080"},
		"custom port":        {port: "9000", want: "9000"},
		"not a number":       {port: "abc", wantErr: true},
		"out of range":       {port: "70000", wantErr: true},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			cfg, err := Load(func(string) string { return tt.port })
			if (err != nil) != tt.wantErr {
				t.Fatalf("error = %v, wantErr %v", err, tt.wantErr)
			}
			if cfg.Port != tt.want {
				t.Errorf("Port = %q, want %q", cfg.Port, tt.want)
			}
		})
	}
}
