.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara211 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara211 demo

grafico:
	./bin/ara211 grafico assets/grafico.svg

serve:
	./bin/ara211 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara211 grafico /tmp/ara211-grafico-check.svg
	diff assets/grafico.svg /tmp/ara211-grafico-check.svg
	./bin/ara211 demo > /dev/null
	./bin/ara211 analisar exemplo/perfil.json > /dev/null

clean:
	rm -rf node_modules dist
