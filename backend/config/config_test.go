package config

import "testing"

func TestLoad(t *testing.T) {
	defaults := Config{Port: "8080", WebOrigin: "http://localhost:3000", LipilaURL: LipilaSandbox}

	tests := map[string]struct {
		env     map[string]string
		want    Config
		wantErr bool
	}{
		"defaults": {want: defaults},
		"everything set": {
			env: map[string]string{
				"APP_PORT": "9000", "WEB_ORIGIN": "https://example.com", "PROXY_HEADER": "X-Real-IP",
				"LIPILA_API_KEY": " key ", "LIPILA_BASE_URL": LipilaLive, "PRICE_ZMW": "2.50",
				"ANTHROPIC_API_KEY": "claude-key",
			},
			want: Config{
				Port: "9000", WebOrigin: "https://example.com", ProxyHeader: "X-Real-IP",
				LipilaKey: "key", LipilaURL: LipilaLive, Price: "2.50",
				AnthropicKey: "claude-key",
			},
		},
		"port is not a number":    {env: map[string]string{"APP_PORT": "abc"}, wantErr: true},
		"port out of range":       {env: map[string]string{"APP_PORT": "70000"}, wantErr: true},
		"origin with a path":      {env: map[string]string{"WEB_ORIGIN": "https://example.com/"}, wantErr: true},
		"origin without a scheme": {env: map[string]string{"WEB_ORIGIN": "example.com"}, wantErr: true},
		"any origin":              {env: map[string]string{"WEB_ORIGIN": "*"}, wantErr: true},
		"another payment host":    {env: map[string]string{"LIPILA_BASE_URL": "https://example.com"}, wantErr: true},
		"key without a price":     {env: map[string]string{"LIPILA_API_KEY": "key"}, wantErr: true},
		"price without a key":     {env: map[string]string{"PRICE_ZMW": "5"}, wantErr: true},
		"zero price":              {env: map[string]string{"LIPILA_API_KEY": "key", "PRICE_ZMW": "0.00"}, wantErr: true},
		"price is not an amount":  {env: map[string]string{"LIPILA_API_KEY": "key", "PRICE_ZMW": "K5"}, wantErr: true},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			cfg, err := Load(func(name string) string { return tt.env[name] })
			if (err != nil) != tt.wantErr {
				t.Fatalf("error = %v, wantErr %v", err, tt.wantErr)
			}
			if cfg != tt.want {
				t.Errorf("got %+v, want %+v", cfg, tt.want)
			}
		})
	}
}
